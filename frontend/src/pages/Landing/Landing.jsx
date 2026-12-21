import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";
function Landing() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [introOpen, setIntroOpen] = useState(false);
  return (
    <div className="landing-page">
      <div className="desk">
  <div className={open ? "journal open" : "journal"}>
    <div className="paper-stack">

    <div className="paper p1"></div>

    <div className="paper p2"></div>

    <div className="paper p3"></div>

    <div className="paper p4"></div>

</div>
<div className="bookmarks">

  <div
    className="bookmark b1"
    onClick={() => navigate("/cases")}
>
    CASES
</div>

<div
    className="bookmark b2"
    onClick={() => navigate("/community")}
>
    COMMUNITY
</div>

<div
    className="bookmark b3"
    onClick={() => navigate("/archives")}
>
    ARCHIVES
</div>

<div
    className="bookmark b4"
    onClick={() => navigate("/profile")}
>
    PROFILE
</div>

</div>
<div className={open ? "cover open" : "cover"}> 

{/* <div className="page-edge"></div>

<div className="bottom-edge"></div> */}


  <div className="journal-content">

    <h1 className="journal-title">
    JOURNAL
    </h1>

    <p className="journal-subtitle">
      Every mystery leaves a trace.
    </p>

    <button className="begin-btn" onClick={() => setOpen(true)}>
      Begin Investigation
    </button>
  
  
  </div>

</div>
{/* TITLE PAGE */}

<div className={introOpen ? "title-page flip" : "title-page"}>

    <div className="title-content">

        <h1 className="title-heading">
            HUNTERS.IO
        </h1>

        <p className="title-quote">
            "Saving people.
            Hunting things.
            The family business."
        </p>

        <div className="title-divider"></div>

        <p className="title-owner">
            Property of
            <br />
            Hunters Network
        </p>

        <button
            className="continue-btn"
            onClick={() => setIntroOpen(true)}
        >
            Continue →
        </button>

    </div>

</div>



{/* FIRST SPREAD */}

<div className={introOpen ? "spread show" : "spread"}>

    <div className="page left">

        <h2>Hunter Dossier</h2>

        <hr />

        <p><strong>Name</strong></p>
        <p>Dean Winchester</p>

        <p><strong>Role</strong></p>
        <p>Hunter</p>

        <p><strong>Rank</strong></p>
        <p>Veteran</p>

    </div>

    <div className="page right">

        <h1>Current Case</h1>

        <hr />

        <h2>The Blackwood Murders</h2>

        <p>Status : Active</p>

        <p>Location : Oregon</p>

       <button
    className="open-case-btn"
    onClick={() => navigate("/cases")}
>
    Open Investigation
</button>

    </div>

</div>

</div>
    </div>
    </div>

   
  );
}

export default Landing;