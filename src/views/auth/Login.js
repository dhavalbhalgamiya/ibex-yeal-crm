import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  Row,
  Col,
  CardBody,
  FormGroup,
  Form,
  Input,
  Button,
  Label,
} from "reactstrap";
import { Link } from "react-router-dom";
import SimpleReactValidator from "simple-react-validator";
import Checkbox from "../../components/@vuexy/checkbox/CheckboxesVuexy";
import { loginApi, msLogin } from "../../redux/actions/apiAction";
import { connect } from "react-redux";
import { history } from "../../history";
import { Mail, Lock, Check, Facebook } from "react-feather";
import loginImg from "../../assets/img/pages/login.png";
import Microsoft from "../../assets/img/svg/microsoft.svg";
import "../../assets/scss/pages/authentication.scss";
import { ComonIcons } from "../../contents/commonIcons";
import {Helmet} from 'react-helmet'

class Login extends React.Component {
  constructor(props) {
    super(props);
    this.validator = new SimpleReactValidator({ autoForceUpdate: this });
  }
  state = {
    email: "",
    password: "",
    remember: false,
  };
  componentDidMount() {
    if (localStorage.getItem("rememberMe")) {
      const loginData = JSON.parse(localStorage.rememberMe);
      if (loginData) {
        this.setState({
          email: loginData.email,
          password: loginData.password,
          isChecked: loginData.isChecked,
        });
      }
    }
  }
  /**
   * 
   * @param {*} e(event)
   * this function checks the validation and then sends the data for issuing token and making the user loggedin 
   */
  handleLogin = (e) => {
    e.preventDefault();

    if (this.validator.allValid()) {
      this.props.loginApi(this.state);
    } else {
      this.validator.showMessages();
    }
  };
  handleRemember = async (e) => {
    this.setState({ remember: e.target.checked });
  };
  MSRedirect = async () => {
    await msLogin();
  };

  render() {
    return (
      <div className="logincard">
            <Helmet htmlAttributes>
        <html lang="en" />
        <title>Login - IBEX</title>
        <meta name="description" content="Basic example" />
      </Helmet>
        {/* <CardHeader className="pb-1">
          <CardTitle>
            <h4 className="mb-0">Login</h4>
          </CardTitle>
        </CardHeader>
        <p className="px-2 auth-title">
          Welcome back, please login to your account.
        </p> */}

        <div className="main-login-logo-wrapper">
          <img
            src={require("../../assets/img/main-logo.svg")}
            className="img-fluid"
            alt="main-logo"
          />
        </div>
        <div className="text-center">
          <h3 className="ib-tx-primary f-bold">Login</h3>
        </div>

        {/* need to comment after credential provide */}
        {/* <Form action="/" className="py-3" onSubmit={this.handleLogin}>
          <FormGroup className="form-label-group position-relative has-icon-left">
            <Input
              type="email"
              placeholder="Email"
              value={this.state.email}
              onChange={(e) => this.setState({ email: e.target.value })}
              required
            />

            <div className="form-control-position">
              <Mail size={15} />
            </div>
            <Label>Email</Label>
          </FormGroup>
          <FormGroup className="form-label-group position-relative has-icon-left">
            <Input
              type="password"
              placeholder="Password"
              value={this.state.password}
              onChange={(e) => this.setState({ password: e.target.value })}
              onBlur={() => this.validator.showMessageFor("password")}
              required
            />
            {this.validator.message(
              "password",
              this.state.password,
              "required|min:6"
            )}
            <div className="form-control-position">
              <Lock size={15} />
            </div>
            <Label>Password</Label>
          </FormGroup>
          <FormGroup className="d-flex justify-content-between align-items-center">
            <Checkbox
              color="primary"
              icon={<Check className="vx-icon" size={16} />}
              label="Remember me"
              defaultChecked={false}
              onChange={this.handleRemember}
            />
            <div className="float-right">
              <Link to="/forgot-password">Forgot Password?</Link>
            </div>
          </FormGroup>

          <Button.Ripple
            color="primary"
            type="submit"
            block
            className="btn-block mb-1 "
          >
            Login
          </Button.Ripple>
        </Form> */}
        {/* need to comment after credential provide end */}

        <div className="text-center">
          <h5 className="light-grey welcome-block h5">
            Welcome back, please login to your account.
          </h5>
        </div>
        <Button.Ripple
          block
          color="transparent"
          className="btn-block btn-ct-black"
          onClick={() => this.MSRedirect()}
        >
          <span className="mr-1">{ComonIcons.Microsoft}</span>
          Sign in with Microsoft
        </Button.Ripple>
      </div>
    );
  }
}
const mapStateToProps = (state) => {
  return {};
};
export default connect(mapStateToProps, { loginApi })(Login);
