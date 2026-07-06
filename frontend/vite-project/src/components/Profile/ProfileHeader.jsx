
export const ProfileHeader = ({user}) => {
  return (
    <div className="flex items-center gap-6">
        <img
        src={user.profileImage || "https://via.placeholder.com/150"}
        alt="Profile"
         className="w-28 h-28 rounded-full border"/>
         <div>
            <h1 className="text-3xl font-bold">
                {user.name}
            </h1>
            <p className="text-gray-500">
           {user.email}
           </p>
         </div>
    </div>
  )
}
