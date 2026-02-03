import React from "react";
import "./InstagramLogin.css";
import phone from "../assets/phone.png";
import googleplay from "../assets/google-play.png";
import microsoft from "../assets/microsoft2.png";

const InstagramLogin = () => {
  return (
    <div>
      <div className="insta-wrapper">
        {/* Left Phone Image */}
        <div className="insta-phone">
          <img src={phone} alt="Instagram preview" />
        </div>

        {/* Right Login Section */}
        <div className="insta-right">
          <div className="insta-card">
            <h1 className="insta-logo">Instagram</h1>

            <input
              type="text"
              placeholder="Phone number, username or email address"
            />
            <input type="password" placeholder="Password" />

            <button className="login-btn">Log in</button>

            <div className="divider">
              <span></span>
              <p>OR</p>
              <span></span>
            </div>

            <div className="fb-login">
              <span>
                <i className="fa-brands fa-square-facebook"></i>&nbsp;Log in
                with Facebook
              </span>
            </div>

            <p className="forgot">Forgotten your password?</p>
          </div>

          <div className="signup-box">
            <p>
              Don’t have an account? <span>Sign up</span>
            </p>
          </div>

          <div className="get-app">
            <p>Get the app.</p>
            <div className="store-buttons">
              <img src={googleplay} alt="Google Play" />
              <img src={microsoft} alt="Microsoft Store" />
            </div>
          </div>
        </div>
      </div>

      <footer className="insta-footer">
        <div className="footer-links">
          <span>Meta</span>
          <span>About</span>
          <span>Blog</span>
          <span>Jobs</span>
          <span>Help</span>
          <span>API</span>
          <span>Privacy</span>
          <span>Terms</span>
          <span>Locations</span>
          <span>Instagram Lite</span>
          <span>Threads</span>
          <span>Contact uploading and non-users</span>
          <span>Meta Verified</span>
        </div>
      </footer>
    </div>
  );
};

export default InstagramLogin;
