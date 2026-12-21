import "./Cases.css";
import BookLayout from "../../components/BookLayout/BookLayout";

function Cases() {
    return (
        <div className="cases-page">

            <div className="spread">

                {/* LEFT PAGE */}

                <div className="page left-page">

                    <h1>CASE FILES</h1>

                    <input
                        className="search-box"
                        placeholder="Search cases..."
                    />

                    <div className="case-list">

                        <div className="case active">
                            The Blackwood Murders
                        </div>

                        <div className="case">
                            Hollow Creek
                        </div>

                        <div className="case">
                            St. Mary's Hospital
                        </div>

                        <div className="case">
                            Lake Cabin
                        </div>

                        <div className="case">
                            Red Forest
                        </div>

                    </div>

                </div>

                {/* RIGHT PAGE */}

                <div className="page right-page">

                    <h1>The Blackwood Murders</h1>

                    <hr />

                    <h3>Status</h3>
                    <p>ACTIVE</p>

                    <h3>Location</h3>
                    <p>Oregon</p>

                    <h3>Difficulty</h3>
                    <p>★★★★☆</p>

                    <h3>Summary</h3>

                    <p>
                        Several disappearances have been reported
                        inside Blackwood Forest. Local authorities
                        found abandoned campsites and unusual
                        symbols carved into nearby trees.
                    </p>

                    <button>
                        Open Investigation
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Cases;