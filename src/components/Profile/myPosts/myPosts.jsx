import style from'./myPosts.module.css';
import Post from './Post/Post.jsx';

const MyPosts = () => {
    return (
        <div>
            my posts
            <div>
                <div >
                    
                    New post
                </div >
                <textarea name="text"  id=""></textarea>
                    <button>кнопка</button>
                <div className='posts'> 
                    <Post/>
                    <Post/>
                    <Post/>
                    <Post/>
                    <Post/>
                    <Post/>
                    
                    
                </div>
            </div>
        </div>  
    );
}

export default MyPosts;