import './App.css'
import user from "./db/profile.json"
import {Profile} from './Profile'

function App() {
  return (
    <>
    <Profile
      username={user.username}
      tag={user.tag}
      location={user.location}
      avatar={user.avatar}
      stats={user.stats}
    />
    </>
  )
}

export default App
