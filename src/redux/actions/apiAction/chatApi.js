import { v4 as uuidv4 } from "uuid";
import { fetchData, msFetch } from "../../../api/methods";
import socketChannel from "../../../api/websocket";
import { setChatMembers, setChatHistory } from "../../actions/chat/chatAction";

const socket = socketChannel();
let messages = [];
let link = null;
let members = [];

//Update Message
export const updateMessages = (message, id) => {
  if (!id) {
    id = message.id;
  }
  const found = messages.filter(m => m.id === id);
  if (found.length) {
    Object.assign(found[0], message);
  } else {
    messages.push(message);
  }
};

//to load chat
export const loadChat = business => {
  return async (dispatch, store) => {
    try {
      await fetchData("/ms_graph/chat", {
        channel: business.chatUrl
      });

      let result = await msFetch(
        business.chatUrl.replace(/channels.*$/, "members")
      );
      result = await result.json();

      if (result && result.value) {
        members = result.value
          .map(({ userId, displayName, email }) => ({
            id: userId,
            name: displayName,
            email
          }))
          .filter(({ email }) => !!email);
        dispatch(setChatMembers(result.value));
      }
    } catch (e) {
      console.log("error loadChat >>", e);
    }
  };
};

// to load history
export const loadHistory = business => {
  return async (dispatch, store) => {
    try {
      const result = await msFetch(business.chatUrl);
      const {
        value: chatMessages = [],
        "@odata.nextLink": nextLink = null
      } = await result.json();

      messages = chatMessages.reverse();
      link = nextLink;
      dispatch(setChatHistory({ messages, link }));
    } catch (e) {
      console.log("error loadHistory >>", e);
    }
  };
};

// to subscribe new chat user
export const subscribe = () => {
  return async (dispatch, store) => {
    socket.on("new_message", message => {
      if (!message?.value) return;

      message.value.forEach(async m => {
        if (!m.resource) return;

        const resource = m.resource.replace(/\('/g, "/").replace(/'\)/g, "");

        const result = await msFetch(
          `https://graph.microsoft.com/v1.0/${resource}`
        );
        updateMessages(await result.json());
      });
    });
  };
};

// to unsubscribe from chat user
export const unsubscribe = () => {
  return async (dispatch, store) => {
    if (socket) {
      socket.off("new_message");
    }
  };
};

//add new message to chat
export const addMessage = (selectedBusiness, message) => {
  return async (dispatch, store) => {
    const body = {
      content: message,
      contentType: "text"
    };
    let user = JSON.parse(localStorage.getItem("ibex-yael-crm"));

    const tempId = uuidv4();

    const me = { name: user.first_name, id: user.teams_user_id };
    await updateMessages({
      id: tempId,
      lastModifiedDateTime: new Date().toISOString(),
      body,
      from: {
        user: {
          displayName: me.name,
          id: me.id
        }
      }
    });

    const result = await msFetch(selectedBusiness.chatUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ body })
    });

    await updateMessages(await result.json(), tempId);
  };
};

//to load history
export const loadMoreHistory = (id, cb = () => {}) => {
  return async (dispatch, store) => {
    if (link) {
      const result = await msFetch(link);
      const {
        value: chatMessages = [],
        "@odata.nextLink": nextLink = null
      } = await result.json();

      messages.unshift(...chatMessages.reverse());
      link = nextLink;
      dispatch(setChatHistory({ messages, link }));
      cb(chatMessages?.length || 0);
    }
  };
};
