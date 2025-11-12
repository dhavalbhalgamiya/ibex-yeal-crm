import React from 'react';
import {Helmet} from 'react-helmet'

class Notes extends React.Component {
  render() {
        const bsname = JSON.parse(localStorage.getItem('oneBusiness')).name

    return (
      <div>
      <Helmet htmlAttributes>
        <html lang="en" />
        <title>Notes - {bsname} - IBEX</title>
        <meta name="description" content="Basic example" />
      </Helmet>
        <h1>I am Notes page</h1>
      </div>
    );
  }
}

export default Notes;
