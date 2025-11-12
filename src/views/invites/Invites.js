import React from "react";
import { Helmet } from "react-helmet";

class Invites extends React.Component {
  render() {
    return (
      <div>
        <Helmet htmlAttributes>
          <html lang="en" />
          <title>Invites - IBEX</title>
          <meta name="description" content="Basic example" />
        </Helmet>
        <h1>I am Invites page</h1>
      </div>
    );
  }
}

export default Invites;
