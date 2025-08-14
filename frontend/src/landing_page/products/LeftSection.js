import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img src={imageURL} alt="urlImage"/>
        </div>
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div>
            <a href={tryDemo} style={{textDecoration:"none"}}>Try Demo</a>
            <a href={learnMore} style={{ marginLeft: "50px" ,textDecoration:"none"}}>
              Learn More
            </a>
          </div>
          <div className="mt-3">
            <a href={googlePlay}>
              <img src="media/googlePlayBadge.svg" alt="googlePlayBadge" />
            </a>
            <a href={appStore}>
              <img
                src="media/appStoreBadge.svg"
                style={{ marginLeft: "50px" }}
              alt="appStoreBadge"/>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;