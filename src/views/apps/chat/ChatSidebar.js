import React from 'react';
import { Card, FormGroup, Input, Badge } from 'reactstrap';
import { X, Search } from 'react-feather';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { connect } from 'react-redux';
import {
  getChats,
  getContactChats,
  searchContacts,
  markSeenAllMessages,
} from '../../../redux/actions/chat/index';
import userImg from '../../../assets/img/portrait/small/avatar-s-11.jpg';
class ChatSidebar extends React.Component {
  // static getDerivedStateFromProps(props, state) {
  //   if (
  //     props.chatMembers.length !== state.chatMembers
  //     // ||
  //     // props.chat.contacts.length !== state.contacts ||
  //     // props.chat.chats.length !== state.chats ||
  //     // props.chat.status !== state.status
  //   ) {
  //     return {
  //       chatsMembers: props.chat.chatMembers,
  //       // contacts: props.chat.contacts,
  //       // chats: props.chat.chats,
  //       // status: props.chat.status,
  //     };
  //   }
  //   // Return null if the state hasn't changed
  //   return null;
  // }
  state = {
    chatsMembers: [],
    messages: [],
    value: '',
    owner: JSON.parse(localStorage.getItem('ibex-yael-crm')),
  };
  getInitials = (str) => {
    const results = [];
    const wordArray = str.split(' ');
    wordArray.forEach((e) => {
      results.push(e[0]);
    });
    return results.join('');
  };
  getChatContents = () => {
    this.props.getChats();
    this.props.getContactChats();
  };

  async componentDidMount() {
    // await this.getChatContents();
    this.setState({
      chatsMembers: this.props.chatMembers,
      // contacts: this.props.chat.contacts,
      // chats: this.props.chat.chats,
      // status: this.props.chat.status,
    });
  }

  handleOnChange = (e) => {
    this.setState({ value: e.target.value });
    this.props.searchContacts(e.target.value);
  };

  render() {
    // const { contacts, chatsContacts, chats, status, value } = this.state;
    // const contactsArr = value.length
    //   ? this.props.chat.filteredContacts
    //   : contacts;
    // const chatsArr = value.length
    //   ? this.props.chat.filteredChats
    //   : chatsContacts;
    // let renderOwner =
    //   contactsArr.length > 0
    //     ? contactsArr.map((contact) => (
    //         <li
    //           key={contact.uid}
    //           onClick={() => {
    //             this.props.handleActiveChat(
    //               contact.uid,
    //               contact,
    //               chats[contact.uid]
    //             );
    //             this.props.markSeenAllMessages(contact.uid);
    //             this.props.mainSidebar(false);
    //           }}
    //         >
    //           <div className='pr-1'>
    //             <span className='avatar avatar-md m-0'>
    //               <img
    //                 src={contact.photoURL}
    //                 alt={contact.displayName}
    //                 height='38'
    //                 width='38'
    //               />
    //             </span>
    //           </div>
    //           <div className='user-chat-info'>
    //             <div className='contact-info'>
    //               <h5 className='text-bold-600 mb-0'>{contact.displayName}</h5>
    //               <p className='truncate'>{contact.about}</p>
    //             </div>
    //           </div>
    //         </li>
    //       ))
    //     : null;
    // let renderMembers =
    //   this.props.chatMembers && Array.isArray(chatsArr)
    //     ? chatsArr.map((chat) => {
    //         let lastMsg =
    //             chats[chat.uid] && chats[chat.uid].msg
    //               ? chats[chat.uid].msg.slice(-1)[0]
    //               : null,
    //           lastMsgDate = new Date(
    //             lastMsg && lastMsg.time ? lastMsg.time : null
    //           ),
    //           lastMsgMonth = lastMsgDate.toLocaleString('default', {
    //             month: 'short',
    //           }),
    //           lastMsgDay = lastMsgDate.getDate();
    //         let pendingMsg =
    //           chats[chat.uid] && chats[chat.uid].msg
    //             ? chats[chat.uid].msg.filter(
    //                 (i) => i.isSeen === false && i.isSent !== true
    //               ).length
    //             : null;
    //         let activeID =
    //           chats[chat.uid] !== undefined ? chats[chat.uid] : null;
    //         return (
    //           <li
    //             key={chat.uid}
    //             onClick={() => {
    //               this.props.handleActiveChat(chat.uid, chat, activeID);
    //               this.props.mainSidebar(false);
    //               this.props.markSeenAllMessages(chat.uid);
    //             }}
    //             className={`${
    //               this.props.activeChatID === chat.uid ? 'active' : ''
    //             }`}
    //           >
    //             <div className='pr-1'>
    //               <span className='avatar avatar-md m-0'>
    //                 <img
    //                   src={chat.photoURL}
    //                   alt={chat.displayName}
    //                   height='38'
    //                   width='38'
    //                 />
    //               </span>
    //             </div>
    //             <div className='user-chat-info'>
    //               <div className='contact-info'>
    //                 <h5 className='text-bold-600 mb-0'>{chat.displayName}</h5>
    //                 <p className='truncate'>
    //                   {lastMsg ? lastMsg.textContent : chat.about}
    //                 </p>
    //               </div>
    //               <div className='contact-meta d-flex- flex-column'>
    //                 <span className='float-right mb-25'>
    //                   {lastMsgMonth + ' ' + lastMsgDay}
    //                 </span>
    //                 {pendingMsg > 0 ? (
    //                   <div className='unseen-msg'>
    //                     <Badge
    //                       className='badge-md float-right'
    //                       color='primary'
    //                       pill
    //                     >
    //                       {pendingMsg}
    //                     </Badge>
    //                   </div>
    //                 ) : null}
    //               </div>
    //             </div>
    //           </li>
    //         );
    //       })
    //     : null;

    let renderOwner =
      this.props.chatMembers.map((chat, i) => {
        if (chat && !chat.roles.includes('owner')) {
          return;
        } else
          return (
            <li
              key={chat.id}
              onClick={() => {
                this.props.handleUserSidebar('open');
                this.props.mainSidebar(false);
                // this.props.markSeenAllMessages(chat.uid);
              }}
              className={'active'}
            >
              <div className='pr-1'>
                <span className='avatar avatar-md m-0'>
                  <span className='avatar avatar-md m-0'>
                    <div className='avatar-with-text'>
                      {this.getInitials(chat.displayName)}
                    </div>
                    <span
                      className={'avatar-status-online avatar-status-lg'}
                    ></span>
                  </span>
                </span>
              </div>
              <div className='user-chat-info'>
                <div className='contact-info'>
                  <h5 className='text-bold-600 mb-0'>{chat.displayName}</h5>
                </div>
                {/* <div className='contact-meta d-flex- flex-column'>
              <span className='float-right mb-25'>
                {lastMsgMonth + ' ' + lastMsgDay}
              </span>
              {pendingMsg > 0 ? (
                <div className='unseen-msg'>
                  <Badge className='badge-md float-right' color='primary' pill>
                    {pendingMsg}
                  </Badge>
                </div>
              ) : null}
            </div> */}
              </div>
            </li>
          );
      }) || [];
    let renderMembers =
      this.props.chatMembers.map((chat, i) => {
        if (chat && chat.roles.includes('owner')) {
          return;
        } else
          return (
            <li key={chat.id}>
              <div className='pr-1'>
                <span className='avatar avatar-md m-0'>
                  <div className='avatar-with-text'>
                    {this.getInitials(chat.displayName)}
                  </div>
                </span>
              </div>
              <div className='user-chat-info'>
                <div className='contact-info'>
                  <h5 className='text-bold-600 mb-0'>{chat.displayName}</h5>
                </div>
              </div>
            </li>
          );
      }) || [];
    return (
      <Card className='sidebar-content h-100'>
        {/* <span
          className="sidebar-close-icon"
          onClick={() => this.props.mainSidebar(false)}
        >
          <X size={15} />
        </span> */}
        {/* <div className="chat-fixed-search">
          <div className="d-flex align-items-center">
            <div className="sidebar-profile-toggle position-relative d-inline-flex">
              <div
                className="avatar"
                onClick={() => this.props.handleUserSidebar("open")}
              >
                <img src={userImg} alt="User Profile" height="40" width="40" />
                <span
                  className={
                    status === "dnd"
                      ? "avatar-status-busy"
                      : status === "away"
                      ? "avatar-status-away"
                      : status === "offline"
                      ? "avatar-status-offline"
                      : "avatar-status-online"
                  }
                />
              </div>
            </div>
            <FormGroup className="position-relative has-icon-left mx-1 my-0 w-100">
              <Input
                className="round"
                type="text"
                placeholder="Search contact or start a new chat"
                onChange={e => this.handleOnChange(e)}
                value={value}
              />
              <div className="form-control-position">
                <Search size={15} />
              </div>
            </FormGroup>
          </div>
        </div>
       */}
        <PerfectScrollbar
          className='chat-user-list list-group'
          options={{
            wheelPropagation: false,
          }}
        >
          {/* <h3 className="primary p-1 mb-0">Contacts</h3> */}
          {/* <ul className='chat-users-list-wrapper media-list'>{renderOwner}</ul> */}
          <h3 className='primary p-1 mb-0'>Chat Members</h3>
          <ul className='chat-users-list-wrapper media-list'>
            {renderMembers}
          </ul>
        </PerfectScrollbar>
      </Card>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    chatMembers: state.chatApp.chat.chatMembers,
  };
};
export default connect(mapStateToProps, {
  getChats,
  getContactChats,
  searchContacts,
  markSeenAllMessages,
})(ChatSidebar);
