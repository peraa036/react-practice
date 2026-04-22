import profilePic from './assets/images.jpg'


function Card(){
    return(
        <div className="card">
            <img className='card-image' src={profilePic} alt="profile picture"></img>
            <h2 className='card-title'>Peckie</h2>
            <p className='card-text'>I do coding.</p>
        </div>
    );
}

export default Card