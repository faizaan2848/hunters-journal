import "./BookLayout.css";

function BookLayout({ left, right, bookmarks }) {
    return (
        <div className="book-layout">

            <div className="paper-stack">

                <div className="paper p1"></div>
                <div className="paper p2"></div>
                <div className="paper p3"></div>
                <div className="paper p4"></div>

            </div>

            <div className="spread">

                <div className="page left-page">

                    {left}

                </div>

                <div className="page right-page">

                    {right}

                </div>

            </div>

            <div className="bookmarks">

                {bookmarks}

            </div>

        </div>
    );
}

export default BookLayout;