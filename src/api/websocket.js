// import React from 'react';
import io from 'socket.io-client';
import { API_ROOT_IP, LOCAL_STORAGE_TOKEN } from '../constant/config';

let socket;

export default () => {
  if (socket) {
    return socket;
  }

  socket = io(`${API_ROOT_IP}`, {
    // transports: ['websocket'],
    reconnect: true,
  });

  socket.on('create_connection_successful', () => console.info('WS connected'));
  socket.on('create_connection_failed', () =>
    console.warn('WS connection failed')
  );

  socket.on('connected', () => {
    socket.emit(
      'server_create_connection',
      JSON.parse(localStorage.getItem(LOCAL_STORAGE_TOKEN))
    );
  });

  return socket;
};
