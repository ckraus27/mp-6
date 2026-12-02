type ProfileProps = {
    name: string;
    username: string;
    pic: string;
    email: string;
}

export default function Profile({user}: {user: ProfileProps}) {
    return (
        <div className = "flex flex-col items-center gap-4 rounded-lg border p-6">
            <img
                src={user.pic}
                alt="Profile picture"
                className = "h-30 w-30 rounded-full"
            />
            <h2 className = "font-bold text-xl leading-tight"> {user.name}</h2>
            <p className="text-sm text-gray-500">{user.username}</p>
            <p>{user.email}</p>
        </div>
    );
}