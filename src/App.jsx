import './App.css'

import {Profile} from './components/Profile'
import {Statistics} from './components/Statistics'
import {FriendList} from './components/FriendList'
import {TransactionHistory} from './components/TransactionHistory'

import stats from './db/stats.json'
import user from "./db/profile.json"
import friends from "./db/friends.json"
import transactions from "./db/transactions.json"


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

    <Statistics title="Upload stats" stats={stats} />;
    <Statistics stats={stats} />;

    <FriendList friends={friends} />
    <TransactionHistory items={transactions}/>
    </>
  )
}

export default App
