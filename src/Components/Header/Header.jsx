import profile from '../../assets/images/profile.png'

const Header = () => {
    return (
        <header className='flex justify-between items-center py-4 mx-auto max-w-7xl border-b border-b-gray-400'>
            <h1 className='text-4xl font-bold text-purple-800'><a href="">BlogsWarm</a></h1>
            <a href=""><img src={profile} alt="" /></a>
        </header>
    );
};

export default Header;