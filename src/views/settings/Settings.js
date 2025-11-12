import React from 'react';
import {Helmet} from 'react-helmet'

class Settings extends React.Component {
  render() {
    return (
      <div>
            <Helmet htmlAttributes>
        <html lang="en" />
        <title>Settings - IBEX</title>
        <meta name="description" content="Basic example" />
      </Helmet>
        <h1>I am Settings page</h1>
      </div>
    );
  }
}

export default Settings;
