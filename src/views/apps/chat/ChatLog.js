import React from 'react';
import ReactDOM from 'react-dom';
import { Input, Button } from 'reactstrap';
import { MessageSquare, Menu, Star, Send } from 'react-feather';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { connect } from 'react-redux';
import { togglePinned, sendMessage } from '../../../redux/actions/chat/index';
import userImg from '../../../assets/img/portrait/small/avatar-s-11.jpg';
import { API_ROOT_IP } from '../../../constant/config';

class ChatLog extends React.Component {
  static getDerivedStateFromProps(props, state) {
    if (
      props.activeUser !== state.activeChat ||
      props.activeChat !== state.activeChat
    ) {
      return {
        activeUser: props.activeUser,
        activeChat: props.activeChat,
      };
    }
    // Return null if the state hasn't changed
    return null;
  }
  state = {
    msg: '',
    activeUser: JSON.parse(localStorage.getItem('ibex-yael-crm')),
    activeChat: null,
  };
  getInitials = (str) => {
    const results = [];
    const wordArray = str.split(' ');
    wordArray.forEach((e) => {
      results.push(e[0]);
    });
    // if (results.length === 2) {
    return results.join('');
    // } else {
    //   return '...';
    // }
  };
  handleMessage = () => {
    if (this.state.msg.length > 0) {
      this.props.handleSubmitMessage(this.state.msg);
      this.setState({
        msg: '',
      });
    }
  };
  componentDidMount() {
    this.scrollToBottom();
    console.log(this.props.chatHistory, 'history');
  }
  componentDidUpdate() {
    this.scrollToBottom();
  }

  handleTime = (time_to, time_from) => {
    const date_time_to = new Date(Date.parse(time_to));
    const date_time_from = new Date(Date.parse(time_from));
    return (
      date_time_to.getFullYear() === date_time_from.getFullYear() &&
      date_time_to.getMonth() === date_time_from.getMonth() &&
      date_time_to.getDate() === date_time_from.getDate()
    );
  };

  scrollToBottom = () => {
    const chatContainer = ReactDOM.findDOMNode(this.chatArea);
    console.log(this.chatArea, '----', chatContainer);
    chatContainer.scrollTop = chatContainer.scrollHeight;
  };
  onYReachStart = () => {
    let business = JSON.parse(localStorage.getItem('oneBusiness'));
    if (business) {
      this.props.loadMoreHistory(business.id, (messagesNumber) => {
        this.scrollToBottom(messagesNumber * 62.5); // 62.5 - height of the  1 message
      });
    }
  };
  render() {
    console.log(this.props.loading, 'loading...');
    // let activeUserUid = activeUser && activeUser.uid ? activeUser.uid : null,
    //   activeChat =
    //     activeUser && activeUser.uid
    //       ? this.props.chat.chats[activeUserUid]
    //       : null;

    // let renderChats =
    //   activeChat && activeChat !== undefined && activeChat.msg
    //     ? activeChat.msg.map((chat, i) => {
    //         let renderSentTime = () => {
    //           if (
    //             i > 0 &&
    //             !this.handleTime(chat.time, activeChat.msg[i - 1].time)
    //           ) {
    //             return (
    //               <div className='divider'>
    //                 <div className='divider-text'>
    //                   {new Date().getDate() +
    //                     ' ' +
    //                     new Date().toLocaleString('default', {
    //                       month: 'short',
    //                     })}
    //                 </div>
    //               </div>
    //             );
    //           }
    //         };
    //         let renderAvatar = () => {
    //           if (i > 0) {
    //             if (
    //               chat.isSent === true &&
    //               activeChat.msg[i - 1].isSent !== true
    //             ) {
    //               return (
    //                 <div className='chat-avatar'>
    //                   <div className='avatar m-0'>
    //                     <img
    //                       src={userImg}
    //                       alt='chat avatar'
    //                       height='40'
    //                       width='40'
    //                     />
    //                   </div>
    //                 </div>
    //               );
    //             } else if (chat.isSent !== true) {
    //               return (
    //                 <div className='chat-avatar'>
    //                   <div className='avatar m-0'>
    //                     <img
    //                       src={activeUser.photoURL}
    //                       alt='chat avatar'
    //                       height='40'
    //                       width='40'
    //                     />
    //                   </div>
    //                 </div>
    //               );
    //             } else {
    //               return '';
    //             }
    //           } else {
    //             return (
    //               <div className='chat-avatar'>
    //                 <div className='avatar m-0'>
    //                   <img
    //                     src={chat.isSent ? userImg : activeUser.photoURL}
    //                     alt='chat avatar'
    //                     height='40'
    //                     width='40'
    //                   />
    //                 </div>
    //               </div>
    //             );
    //           }
    //         };
    //         return (
    //           <React.Fragment key={i}>
    //             {renderSentTime()}
    //             <div
    //               className={`chat ${
    //                 chat.isSent !== true ? 'chat-left' : 'chat-right'
    //               }`}
    //             >
    //               {renderAvatar()}
    //               <div className='chat-body'>
    //                 <div className='chat-content'>{chat.textContent}</div>
    //               </div>
    //             </div>
    //           </React.Fragment>
    //         );
    //       })
    //     : null;
    let renderChats =
      this.props.chatHistory && this.props.chatHistory.messages
        ? this.props.chatHistory.messages.map((chat, i) => {
            let renderAvatar = () => {
              if (i >= 0) {
                return (
                  <div className='chat-avatar'>
                    <div className='avatar m-0'>
                      <div className='avatar-with-text'>
                        {this.getInitials(chat.from.user.displayName)}
                      </div>
                    </div>
                  </div>
                );
              }
            };
            return (
              <React.Fragment key={i}>
                {chat.from ? <div
                  className={`chat ${
                    chat.from.user.id !== this.state.activeUser.teams_user_id
                      ? 'chat-left'
                      : 'chat-right'
                  }`}
                >
                  {renderAvatar()}
                  <div className='chat-body'>
                    <div className='chat-content'>{chat.body.content}</div>
                  </div>
                </div> : ''}
              </React.Fragment>
            );
          })
        : null;

    return (
      <div className='content-right'>
        <div className='chat-app-window'>
          <div
            className={`start-chat-area ${
              this.props.chatHistory && this.props.chatHistory.messages
                ? 'd-none'
                : 'd-flex'
            }`}
          >
            <span className='mb-1 start-chat-icon'>
              <MessageSquare size={50} />
            </span>

            <h4 className='py-50 px-1 sidebar-toggle start-chat-text'>
              Loading messages...
            </h4>
          </div>
          <div
            className={`active-chat ${
              !this.props.chatHistory && this.props.chatHistory.messages
                ? 'd-none'
                : 'd-block'
            }`}
          >
            {/* <div className="chat_navbar">
              <header className="chat_header d-flex justify-content-between align-items-center p-1">
                <div className="d-flex align-items-center">
                  <div
                    className="sidebar-toggle d-block d-lg-none mr-1"
                    onClick={() => this.props.mainSidebar(true)}
                  >
                    <Menu size={24} />
                  </div>
                  <div
                    className="avatar user-profile-toggle m-0 m-0 mr-1"
                    onClick={() => this.props.handleReceiverSidebar("open")}
                  >
                    <img
                      src={activeUser !== null ? activeUser.photoURL : ""}
                      alt={activeUser !== null ? activeUser.displayName : ""}
                      height="40"
                      width="40"
                    />
                    <span
                      className={`
                    ${
                      activeUser !== null &&
                      activeUser.status === "do not disturb"
                        ? "avatar-status-busy"
                        : activeUser !== null && activeUser.status === "away"
                        ? "avatar-status-away"
                        : activeUser !== null && activeUser.status === "offline"
                        ? "avatar-status-offline"
                        : "avatar-status-online"
                    }
                    `}
                    />
                  </div>
                  <h6 className="mb-0">
                    {activeUser !== null ? activeUser.displayName : ""}
                  </h6>
                </div>
                <span
                  className="favorite"
                  onClick={() => {
                    if (activeChat) {
                      this.props.togglePinned(
                        activeUser.uid,
                        !activeChat.isPinned
                      )
                    }
                  }}
                >
                  <Star
                    size={22}
                    stroke={
                      activeChat && activeChat.isPinned === true
                        ? "#FF9F43"
                        : "#626262"
                    }
                  />
                </span>
              </header>
            </div> */}
            {/* <div className='chat_navbar'>
              <header className='chat_header d-flex justify-content-between align-items-center p-1'>
                <div className='d-flex align-items-center'>
                  <div className='sidebar-toggle d-block d-lg-none mr-1'>
                    <Menu size={24} />
                  </div>
                  <div className='avatar user-profile-toggle m-0 m-0 mr-1'>
                    <img
                      src={
                        JSON.parse(localStorage.getItem('oneBusiness'))
                          ? JSON.parse(localStorage.getItem('oneBusiness'))
                              .image_small
                            ? `${API_ROOT_IP}/media/${
                                JSON.parse(localStorage.getItem('oneBusiness'))
                                  .image_small
                              }`
                            : userImg
                          : userImg
                      }
                      alt={
                        JSON.parse(localStorage.getItem('oneBusiness'))
                          ? this.getInitials(
                              JSON.parse(localStorage.getItem('oneBusiness'))
                                .name
                            )
                          : ''
                      }
                      height='40'
                      width='40'
                    />
                    <span className={'avatar-status-online'} />
                  </div>
                  <h6 className='mb-0'>
                    {JSON.parse(localStorage.getItem('oneBusiness'))
                      ? JSON.parse(localStorage.getItem('oneBusiness')).name
                      : ''}
                  </h6>
                </div>
              </header>
            </div> */}
            <PerfectScrollbar
              className='user-chats'
              options={{
                wheelPropagation: false,
              }}
              ref={(el) => {
                this.chatArea = el;
              }}
              onYReachStart={this.onYReachStart()}
            >
              <div className='chats'>{renderChats}</div>
            </PerfectScrollbar>
            <div className='chat-app-form'>
              <form
                className='chat-app-input d-flex align-items-center'
                onSubmit={(e) => {
                  e.preventDefault();
                  this.handleMessage();
                }}
              >
                <Input
                  type='text'
                  className='message mr-1 ml-50'
                  placeholder='Type your message'
                  value={this.state.msg}
                  onChange={(e) => {
                    e.preventDefault();
                    this.setState({
                      msg: e.target.value,
                    });
                  }}
                />
                <Button color='primary'>
                  <Send className='d-lg-none' size={15} />
                  <span className='d-lg-block d-none'>Send</span>
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
const mapStateToProps = (state) => {
  return {
    chatHistory: state.chatApp.chat.chatHistory,
  };
};
export default connect(mapStateToProps, { togglePinned, sendMessage })(ChatLog);
