import PropTypes from "prop-types";
import Bookmark from "../Bookmark/Bookmark";

const Bookmarks = ({bookmarks, readingTime}) => {
    return (
        <div>
            <h3 className="md:1/3 text-2xl font-bold text-center text-purple-800 bg-purple-100 border-2 mt-4 p-4 rounded-xl">Reading Time: {readingTime}</h3>
            <div className=" bg-gray-200 w-100 mt-4 p-4 rounded-xl">
                <h2 className="md:1/3 text-2xl font-bold text-center m-4">Bookmarked Blogs: {bookmarks.length}</h2>
                {
                    bookmarks.map((bookmark, idx) => <Bookmark 
                        key={idx} 
                        bookmark={bookmark}
                    ></Bookmark>)
                }
            </div>
        </div>
    );
};

Bookmarks.propTypes={
    bookmarks: PropTypes.array,
    readingTime: PropTypes.number
}

export default Bookmarks;