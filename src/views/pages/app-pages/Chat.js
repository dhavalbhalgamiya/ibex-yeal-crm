import React from 'react';
import Sidebar from 'react-sidebar';
import { connect } from 'react-redux';
import { ContextLayout } from '../../../utility/context/Layout';
import ChatSidebarContent from '../../apps/chat/ChatSidebar';
import ChatLog from '../../apps/chat/ChatLog';
import ReceiverSidebar from '../../apps/chat/receiverProfile';
import UserSidebar from '../../apps/chat/UserSidebar';
import '../../../assets/scss/pages/app-chat.scss';
import {
  loadChat,
  loadHistory,
  subscribe,
  addMessage,
  unsubscribe,
  loadMoreHistory,
} from '../../../redux/actions/apiAction/chatApi';
import { Helmet } from 'react-helmet';
const mql = window.matchMedia(`(min-width: 992px)`);

class Chat extends React.Component {
  state = {
    userProfile: false,
    sidebarDocked: mql.matches,
    sidebarOpen: false,
    activeChatID: null,
    activeChat: null,
    activeUser: null,
    receiverProfile: false,
    userSidebar: false,
    loading: false,
  };
  componentDidMount() {
    let business = JSON.parse(localStorage.getItem('oneBusiness'));
    if (business.chat_url) {
      business.chatUrl = business.chat_url;
    }
    this.setState({ loading: true });
    this.props.loadChat(business);
    this.props.loadHistory(business);
    this.props.subscribe();
    this.setState({ loading: false });
  }
  handleUserSidebar = (status) => {
    if (status === 'open') {
      this.setState({
        userProfile: true,
      });
    } else {
      this.setState({
        userProfile: false,
      });
    }
  };
  handleActiveChat = (id, user, chats) => {
    this.setState({
      activeChatID: id,
      activeUser: user,
      activeChat: chats,
    });
  };

  UNSAFE_componentWillMount() {
    mql.addListener(this.mediaQueryChanged);
  }

  componentWillUnmount() {
    mql.removeListener(this.mediaQueryChanged);
    this.props.unsubscribe();
  }

  onSetSidebarOpen = (open) => {
    this.setState({ sidebarOpen: open });
  };

  mediaQueryChanged = () => {
    this.setState({ sidebarDocked: mql.matches, sidebarOpen: false });
  };

  handleReceiverSidebar = (status) => {
    status === 'open'
      ? this.setState({
          receiverProfile: true,
        })
      : this.setState({
          receiverProfile: false,
        });
  };

  handleUserSidebar = (status) => {
    status === 'open'
      ? this.setState({
          userSidebar: true,
        })
      : this.setState({
          userSidebar: false,
        });
  };
  sendText = async (msg) => {
    let business = JSON.parse(localStorage.getItem('oneBusiness'));
    if (business.chat_url) {
      business.chatUrl = business.chat_url;
    }
    await this.props.addMessage(business, msg);
    await this.props.loadHistory(business);
  };

  render() {
    return (
      <div className='chat-application position-relative'>
        <Helmet htmlAttributes>
          <html lang='en' />
          <title>Chat - IBEX</title>
          <meta name='description' content='Basic example' />
        </Helmet>
        <div
          className={`chat-overlay ${
            this.state.receiverProfile ||
            this.state.userSidebar ||
            this.state.sidebarOpen
              ? 'show'
              : 'd-none'
          }`}
          onClick={() => {
            this.handleReceiverSidebar('close');
            this.handleUserSidebar('close');
            this.onSetSidebarOpen(false);
          }}
        />
        <ContextLayout.Consumer>
          {(context) => (
            <Sidebar
              sidebar={
                <ChatSidebarContent
                  activeChatID={this.state.activeChatID}
                  handleActiveChat={this.handleActiveChat}
                  handleUserSidebar={this.handleUserSidebar}
                  mainSidebar={this.onSetSidebarOpen}
                />
              }
              docked={this.state.sidebarDocked}
              open={this.state.sidebarOpen}
              touch={false}
              sidebarClassName='chat-sidebar'
              contentClassName='sidebar-children d-none'
              pullRight={context.state.direction === 'rtl'}
            >
              ""
            </Sidebar>
          )}
        </ContextLayout.Consumer>
        <UserSidebar
          userProfile={this.state.userSidebar}
          handleUserSidebar={this.handleUserSidebar}
        />
        <ChatLog
          activeChat={this.state.activeChat}
          activeUser={this.state.activeUser}
          handleReceiverSidebar={this.handleReceiverSidebar}
          mainSidebar={this.onSetSidebarOpen}
          mql={mql}
          handleActiveChat={this.handleActiveChat}
          handleSubmitMessage={this.sendText}
          loadMoreHistory={this.props.loadMoreHistory}
          loading={this.state.loading}
        />
        {/* <ReceiverSidebar
          activeUser={this.state.activeUser}
          receiverProfile={this.state.receiverProfile}
          handleReceiverSidebar={this.handleReceiverSidebar}
        /> */}
      </div>
    );
  }
}
const mapStateToProps = (state) => {
  return { business: state.business.oneBusiness };
};
export default connect(mapStateToProps, {
  loadChat,
  loadHistory,
  subscribe,
  addMessage,
  unsubscribe,
  loadMoreHistory,
})(Chat);
