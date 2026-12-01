import PropTypes from 'prop-types';
import { FaRegBookmark } from 'react-icons/fa';

const Blog = ({blog,handleAddBookmarks,handleMarkAsRead}) => {
    
    const {id, title, cover, author, author_img, posted_date, reading_time, hashtags} = blog;

    return (
        <div className='mb-20 p-2 border-gray-400 border-2 rounded-b-2xl'>
            <img className='w-full' src={cover} alt={`Cover picture of the title "${title}"`} />
            <div className=' px-2 py-8'>
            <div className='flex justify-between'>
                <div className='flex gap-3 mb-4'>
                    <img className='rounded-full w-14' src={author_img} alt="" />
                    <div>
                        <h3 className="text-2xl">{author}</h3>
                        <p>{posted_date}</p>
                    </div>
                </div>
                <div>
                    <span>{reading_time} min read</span>
                    <button onClick={()=>handleAddBookmarks(blog)} className='ml-2 text-xl text-red-600'><FaRegBookmark></FaRegBookmark></button>
                </div>
            </div>
            <h2 className="text-4xl mb-4">{title}</h2>
            <div>
            {
                hashtags.map((hash,idx) => <span key={idx}><a href=''>#{hash} </a></span>)
            }
            </div>
            <button onClick={()=>handleMarkAsRead(id, reading_time)} className='text-purple-800 font-bold underline mt-4'>Mark as read</button>
            </div>
        </div>
    );
};

Blog.propTypes ={
    blog: PropTypes.object.isRequired,
    handleAddBookmarks: PropTypes.func,
    handleMarkAsRead: PropTypes.func
}

export default Blog;