import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faTelegram } from "@fortawesome/free-brands-svg-icons";
import "../../src/assets/Footer/anchor.css";

function Footer() {
  return (
    <footer style={{ backgroundColor: "#fff" }}>
      <div
        className="container border-top mt-5"
        style={{ backgroundColor: "#fff" }}
      >
        <div className="row mt-5">
          <div className="col">
            <img
              src="media/logo.png"
              alt="logo"
              style={{ width: "20%" }}
            />
            <p>
              &copy; 2010 - 2024, Not Zerodha Broking Ltd. All rights reserved.
            </p>
            <div className="row">
              <p>
                <a href="/" style={{ color: "black" }}>
                  <FontAwesomeIcon icon={faXTwitter} />
                </a>
                &nbsp;&nbsp;&nbsp;
                <a href="/" style={{ color: "black" }}>
                  <FontAwesomeIcon icon={faFacebook} />
                </a>
                &nbsp;&nbsp;&nbsp;
                <a href="/" style={{ color: "black" }}>
                  <FontAwesomeIcon icon={faInstagram} />
                </a>
                &nbsp;&nbsp;&nbsp;
                <a href="/" style={{ color: "black" }}>
                  <FontAwesomeIcon icon={faLinkedin} />
                </a>
              </p>
            </div>
            <br />

            <div className="row">
              <p>
                <a href="/" style={{ color: "black" }}>
                  <FontAwesomeIcon icon={faWhatsapp} />
                </a>
                &nbsp;&nbsp;&nbsp;
                <a href="/" style={{ color: "black" }}>
                  <FontAwesomeIcon icon={faYoutube} />
                </a>
                &nbsp;&nbsp;&nbsp;
                <a href="/" style={{ color: "black" }}>
                  <FontAwesomeIcon icon={faTelegram} />
                </a>
              </p>
            </div>

            <div className="row">
              <div className="col-6">
                <img src="media/googlePlayBadge.svg" alt="" />
              </div>
              <div className="col-6">
                <img src="media/appstoreBadge.svg" alt="" />
              </div>
            </div>
          </div>
          <div className="col">
            <p>Company</p>
            <a href="/" className="anchor-change">
              About
            </a>
            <br />
            <a href="/" className="anchor-change">
              Products
            </a>
            <br />
            <a href="/" className="anchor-change">
              Pricing
            </a>
            <br />
            <a href="/" className="anchor-change">
              Referral programme
            </a>
            <br />
            <a href="/" className="anchor-change">
              Careers
            </a>
            <br />
            <a href="/" className="anchor-change">
              Zerodha.tech
            </a>
            <br />
            <a href="/" className="anchor-change">
              Press & media
            </a>
            <br />
            <a href="/" className="anchor-change">
              Zerodha cares (CSR)
            </a>
            <br />
          </div>
          <div className="col">
            <p>Support</p>
            <a href="/" className="anchor-change">
              Contact
            </a>
            <br />
            <a href="/" className="anchor-change">
              Support portal
            </a>
            <br />
            <a href="/" className="anchor-change">
              Z-Connect blog
            </a>
            <br />
            <a href="/" className="anchor-change">
              List of charges
            </a>
            <br />
            <a href="/" className="anchor-change">
              Downloads & resources
            </a>
            <br />
          </div>
          <div className="col">
            <p>Account</p>
            <a href="/" className="anchor-change">
              Open an account
            </a>
            <br />
            <a href="/" className="anchor-change">
              Fund transfer
            </a>
            <br />
            <a href="/" className="anchor-change">
              60 day challenge
            </a>
            <br />
          </div>
        </div>
        <div className="mt-5 text-muted" style={{ fontSize: "14px" }}>
          <p>
            Zerodha Broking Ltd.: Member of NSE & BSE - SEBI Registration no.:
            INZ000031633 CDSL: Depository services through Zerodha Securities
            Pvt. Ltd. - SEBI Registration no.: IN-DP-100-2015 Commodity Trading
            through Zerodha Commodities Pvt. Ltd. MCX: 46025 - SEBI Registration
            no.: INZ000038238 Registered Address: Zerodha Broking Ltd.,
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any
            complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear
            Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please
            create a ticket here.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
