/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Home, 
  Search, 
  PlusSquare, 
  Heart, 
  MessageCircle, 
  Bookmark, 
  MoreHorizontal, 
  Send, 
  Compass, 
  Film, 
  User,
  Instagram,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface PostData {
  id: string;
  username: string;
  userImage: string;
  postImage: string;
  likes: number;
  caption: string;
  time: string;
}

interface StoryData {
  id: string;
  username: string;
  image: string;
  isLive?: boolean;
}

// --- Mock Data ---
const STORIES: StoryData[] = [
  { id: '1', username: 'Your Story', image: 'https://picsum.photos/seed/user1/150/150' },
  { id: '2', username: 'cyber_punk', image: 'https://picsum.photos/seed/user2/150/150', isLive: true },
  { id: '3', username: 'neon_rider', image: 'https://picsum.photos/seed/user3/150/150' },
  { id: '4', username: 'digital_nomad', image: 'https://picsum.photos/seed/user4/150/150' },
  { id: '5', username: 'future_vibe', image: 'https://picsum.photos/seed/user5/150/150' },
  { id: '6', username: 'pixel_art', image: 'https://picsum.photos/seed/user6/150/150' },
  { id: '7', username: 'glitch_cat', image: 'https://picsum.photos/seed/user7/150/150' },
];

const POSTS: PostData[] = [
  {
    id: '1',
    username: 'neon_rider',
    userImage: 'https://picsum.photos/seed/user3/150/150',
    postImage: 'https://picsum.photos/seed/post1/1080/1080',
    likes: 1240,
    caption: 'Lost in the holographic lights of the city. #future #hollogram',
    time: '2 HOURS AGO'
  },
  {
    id: '2',
    username: 'cyber_punk',
    userImage: 'https://picsum.photos/seed/user2/150/150',
    postImage: 'https://picsum.photos/seed/post2/1080/1350',
    likes: 856,
    caption: 'The grid is calling. Who is coming with me? ⚡️',
    time: '5 HOURS AGO'
  },
  {
    id: '3',
    username: 'digital_nomad',
    userImage: 'https://picsum.photos/seed/user4/150/150',
    postImage: 'https://picsum.photos/seed/post3/1080/1080',
    likes: 3201,
    caption: 'Working from the edge of the metaverse today. 🌐',
    time: '1 DAY AGO'
  }
];

// --- Components ---

const SidebarItem: React.FC<{ icon: any, label: string, active?: boolean }> = ({ icon: Icon, label, active = false }) => (
  <div className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all duration-200 hover:bg-white/10 ${active ? 'font-bold' : 'font-normal'}`}>
    <Icon size={26} className={active ? 'text-hologram-blue' : 'text-white'} />
    <span className="hidden xl:block text-lg">{label}</span>
  </div>
);

const StoryItem: React.FC<{ story: StoryData }> = ({ story }) => (
  <div className="flex flex-col items-center gap-1 min-w-[80px]">
    <div className={`p-[3px] rounded-full ${story.isLive ? 'bg-red-500' : 'hologram-gradient'}`}>
      <div className="p-[2px] bg-black rounded-full">
        <img 
          src={story.image} 
          alt={story.username} 
          className="w-16 h-16 rounded-full object-cover border-2 border-transparent"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
    <span className="text-xs truncate w-full text-center opacity-80">{story.username}</span>
    {story.isLive && (
      <span className="bg-red-500 text-[10px] font-bold px-1 rounded absolute mt-14 border border-black">LIVE</span>
    )}
  </div>
);

const Post: React.FC<{ post: PostData }> = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-8 border-b border-white/10 pb-4 max-w-[470px] mx-auto"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <div className="p-[2px] hologram-gradient rounded-full">
            <img src={post.userImage} alt={post.username} className="w-8 h-8 rounded-full border-2 border-black" referrerPolicy="no-referrer" />
          </div>
          <span className="font-semibold text-sm hover:opacity-70 cursor-pointer">{post.username}</span>
          <span className="opacity-50 text-sm">• {post.time.split(' ')[0]}</span>
        </div>
        <MoreHorizontal size={20} className="cursor-pointer opacity-70" />
      </div>

      {/* Image */}
      <div className="relative aspect-square overflow-hidden rounded-md border border-white/5 bg-white/5">
        <img 
          src={post.postImage} 
          alt="Post content" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between py-3">
        <div className="flex items-center gap-4">
          <button onClick={() => setLiked(!liked)} className="transition-transform active:scale-125">
            <Heart size={26} className={liked ? 'fill-red-500 text-red-500' : 'hover:opacity-70'} />
          </button>
          <MessageCircle size={26} className="hover:opacity-70 cursor-pointer" />
          <Send size={26} className="hover:opacity-70 cursor-pointer" />
        </div>
        <button onClick={() => setSaved(!saved)}>
          <Bookmark size={26} className={saved ? 'fill-white' : 'hover:opacity-70'} />
        </button>
      </div>

      {/* Content */}
      <div className="px-1">
        <p className="font-bold text-sm mb-1">{post.likes.toLocaleString()} likes</p>
        <p className="text-sm">
          <span className="font-bold mr-2">{post.username}</span>
          {post.caption}
        </p>
        <p className="text-sm opacity-50 mt-2 cursor-pointer">View all comments</p>
        <input 
          type="text" 
          placeholder="Add a comment..." 
          className="w-full bg-transparent text-sm mt-2 focus:outline-none opacity-50 focus:opacity-100"
        />
      </div>
    </motion.div>
  );
};

export default function App() {
  return (
    <div className="flex min-h-screen bg-black font-sans">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col fixed h-full w-20 xl:w-64 border-r border-white/10 p-4 z-50 bg-black">
        <div className="mb-10 px-3">
          <h1 className="text-2xl font-display font-bold hologram-text hidden xl:block">HOLLOGRAM</h1>
          <Zap className="xl:hidden text-hologram-blue" size={32} />
        </div>
        
        <nav className="flex flex-col gap-2 flex-1">
          <SidebarItem icon={Home} label="Home" active />
          <SidebarItem icon={Search} label="Search" />
          <SidebarItem icon={Compass} label="Explore" />
          <SidebarItem icon={Film} label="Reels" />
          <SidebarItem icon={MessageCircle} label="Messages" />
          <SidebarItem icon={Heart} label="Notifications" />
          <SidebarItem icon={PlusSquare} label="Create" />
          <SidebarItem icon={User} label="Profile" />
        </nav>

        <div className="mt-auto">
          <SidebarItem icon={MoreHorizontal} label="More" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-20 xl:ml-64 pb-20 md:pb-0">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 sticky top-0 bg-black/80 backdrop-blur-lg z-40 border-b border-white/10">
          <h1 className="text-xl font-display font-bold hologram-text">HOLLOGRAM</h1>
          <div className="flex items-center gap-4">
            <Heart size={24} />
            <MessageCircle size={24} />
          </div>
        </header>

        <div className="max-w-[1000px] mx-auto flex gap-8 py-4 px-4">
          {/* Feed Section */}
          <div className="flex-1 max-w-[630px]">
            {/* Stories */}
            <div className="flex gap-4 overflow-x-auto no-scrollbar py-4 mb-4 border-b border-white/10 md:border-none">
              {STORIES.map(story => (
                <StoryItem key={story.id} story={story} />
              ))}
            </div>

            {/* Posts */}
            <div className="flex flex-col">
              {POSTS.map(post => (
                <Post key={post.id} post={post} />
              ))}
            </div>
          </div>

          {/* Suggestions - Desktop Only */}
          <div className="hidden lg:block w-[320px] pt-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <img src="https://picsum.photos/seed/me/150/150" alt="Me" className="w-12 h-12 rounded-full border border-white/10" referrerPolicy="no-referrer" />
                <div>
                  <p className="font-bold text-sm">ashraf_n</p>
                  <p className="text-sm opacity-50">Ashraf Nagouri</p>
                </div>
              </div>
              <button className="text-hologram-blue text-xs font-bold">Switch</button>
            </div>

            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-bold opacity-50">Suggested for you</span>
              <button className="text-xs font-bold">See All</button>
            </div>

            <div className="flex flex-col gap-4">
              {['glitch_master', 'void_walker', 'prism_effect'].map((user, i) => (
                <div key={user} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={`https://picsum.photos/seed/sug${i}/150/150`} alt={user} className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
                    <div>
                      <p className="font-bold text-xs">{user}</p>
                      <p className="text-[10px] opacity-50">Followed by neon_rider + 2 more</p>
                    </div>
                  </div>
                  <button className="text-hologram-blue text-xs font-bold">Follow</button>
                </div>
              ))}
            </div>

            <div className="mt-10 text-[10px] opacity-30 flex flex-wrap gap-x-2 gap-y-1">
              <span>About</span><span>Help</span><span>Press</span><span>API</span><span>Jobs</span><span>Privacy</span><span>Terms</span><span>Locations</span><span>Language</span>
            </div>
            <p className="mt-6 text-[10px] opacity-30">© 2026 HOLLOGRAM FROM FUTURE</p>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 w-full bg-black border-t border-white/10 flex justify-around items-center p-3 z-50">
        <Home size={28} className="text-hologram-blue" />
        <Search size={28} />
        <Film size={28} />
        <PlusSquare size={28} />
        <div className="w-7 h-7 rounded-full border border-white/20 overflow-hidden">
          <img src="https://picsum.photos/seed/me/150/150" alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
      </nav>
    </div>
  );
}
