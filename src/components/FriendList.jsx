function FriendListItem({avatar, name, isOnline}) {
    return (
        <div className="friend">
            <img src={avatar} alt='Profile avatar' />
            <p>{name}</p>
            { isOnline ? <p>Active</p> : <p>Inactive</p>}
        </div>
    )
}

export function FriendList({friends}) {
  return (
    <ul className="friend-list">
        {friends.map(a => {
            return (
                <FriendListItem 
                    key={a.id}
                    avatar={a.avatar}
                    name={a.name}
                    isOnline={a.isOnline}
                />
            )
        })}
    </ul>
  )
}