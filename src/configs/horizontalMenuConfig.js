import React from 'react';
import * as Icon from 'react-feather';
import { store } from '../redux/storeConfig/store';

let businessId = store.getState().business.businessId;

const horizontalMenuConfig = [
  {
    id: 'details',
    title: 'Details',
    type: 'item',
    navLink: `/businesses/:id/details`,
    permissions: ['admin', 'editor'],
  },
  {
    id: 'Tasks',
    title: 'Tasks',
    type: 'item',
    navLink: `/businesses/:id/tasks`,
    permissions: ['admin', 'editor'],
  },
  {
    id: 'SQR',
    title: 'SQR',
    type: 'item',
    navLink: `/businesses/:id/sqr`,
    permissions: ['admin', 'editor'],
  },
  {
    id: 'Chat',
    title: 'Chat',
    type: 'item',
    navLink: `/businesses/:id/chat`,
    permissions: ['admin', 'editor'],
  },
  {
    id: 'Reports',
    title: 'Reports',
    type: 'item',
    navLink: '/Reports',
    permissions: ['admin', 'editor'],
  },
  {
    id: 'MerchantCenter',
    title: 'Merchant Center',
    type: 'item',
    navLink: '/businesses/:id/merchant',
    permissions: ['admin', 'editor'],
  },
  {
    id: 'AccountSetup',
    title: 'Account Setup',
    type: 'item',
    navLink: '/AccountSetup',
    permissions: ['admin', 'editor'],
  },
  {
    id: 'Onboarding',
    title: 'Onboarding',
    type: 'item',
    navLink: '/Onboarding',
    permissions: ['admin', 'editor'],
  },
  {
    id: 'Notes',
    title: 'Notes',
    type: 'item',
    navLink: `/businesses/:id/notes`,
    permissions: ['admin', 'editor'],
  },
  {
    id: 'Files',
    title: 'Files',
    type: 'item',
    navLink: `/businesses/:id/files`,
    permissions: ['admin', 'editor'],
  },
  {
    id: 'Settings',
    title: 'Settings',
    type: 'item',
    navLink: `/businesses/:id/settings`,
    permissions: ['admin', 'editor'],
  },
];

export default horizontalMenuConfig;
