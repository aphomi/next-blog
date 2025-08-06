import { useState, useEffect } from 'react';
import Image from 'next/image';


export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [fullname, setFullname] = useState('');
  const [useremail, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [submittedComment, setSubmittedComment] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.error(err));
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmittedComment({ fullname, useremail, comment });
    setFullname('');
    setEmail('');
    setComment('');
  }

  return (
    <div className="min-h-screen bg-[#e1ffe5] font-serif p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">Conversations with Trees</h1>
      <hr/>
       <Image
       src="/images/tree (1).jpg"
       alt="A peaceful forest"
       width={400}
       height={300}
       className="rounded-lg shadow-md"
       />
      
      <p>There’s something quietly profound about standing beneath a tree 
        that’s seen more than you ever will. Its silence isn’t empty — it’s full.
        Full of seasons passed, storms weathered, and sunrises witnessed without 
        needing to tell a soul. I go to trees when the world becomes too much. 
        Not for advice, but for a kind of presence. They don’t ask for attention, 
        they just are. And somehow, that’s enough to remind me how to be.
      </p>
        
        <Image
       src="/images/tree (2).jpg"
       alt="A peaceful forest"
       width={200}
       height={300}
       className="rounded-lg shadow-md"
       />

       <Image
       src="/images/tree (4).jpg"
       alt="A peaceful forest"
       width={200}
       height={300}
       className="rounded-lg shadow-md"
       />

       <Image
       src="/images/tree (3).jpg"
       alt="A peaceful forest"
       width={200}
       height={300}
       className="rounded-lg shadow-md"
       />

       <Image
       src="/images/tree (6).jpg"
       alt="A peaceful forest"
       width={200}
       height={300}
       className="rounded-lg shadow-md"
       />

      <br/>
      <p2>I once rested my hand on the rough bark of a  towering fig and asked it,
          half-jokingly, if it ever got tired of standing still. It didn’t answer —
          not in words — but in the hush between birdsong and breeze, I felt it say, 
          “Stillness sees everything.” And it’s true. Trees move too, but never frantically. 
          Their growth is patient, unapologetic. They shed what no longer serves them and bloom
          when the time is right. No panic. No hurry. Just rhythm. I think that’s a kind of wisdom.
          
        </p2>
        <br/>
        <p3>When I walk among trees now, I speak less. Not out of reverence, but because it feels like they already understand. They’ve seen people come and go, shout and silence themselves, build and break. They stay. Watching. Listening. Offering shade, never judgment. Maybe that’s what conversations with trees really are — not exchanges, but reminders. That we too can root ourselves in stillness, stretch toward the light, and let go when it’s time.</p3>

      <h2 className="text-3xl font-semibold mb-4">Other Blog Posts</h2>
      <div className="space-y-6 mb-8">
        {posts.map(post => (
          <div key={post.id} className="p-4 border border-green-700 rounded bg-white shadow">
            <h3 className="font-bold text-xl mb-2">{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
      <h3>About author</h3>
          <p>Aphomia Wodajo</p>
          <a href = "https://www.instagram.com/aphomia_?igsh=NGM5ZnEzcmV4Z2Rk">instagram</a>
          <br/>
          <a href = "mailto:aphomiawodajo@gmail.com">email</a>
     
      <h2 className="text-3xl font-semibold mt-12 mb-4">Leave a comment here</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <label>
          Full Name
          <input
            type="text"
            value={fullname}
            onChange={e => setFullname(e.target.value)}
            required
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-green-700"
          /><br/>
        </label>
        <label>
          Email
          <input
            type="text"
            value={useremail}
            onChange={e => setEmail(e.target.value)}
            required
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-green-700"
          /><br />
        </label>
        <label>
          Comment
          <input
            type="text"
            value={comment}
            onChange={e => setComment(e.target.value)}
            required
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-green-700"
            
          />
        </label><br/>
        <button type="submit" className="bg-green-700 text-white px-6 py-3 rounded hover:bg-green-800 transition">
          Submit
        </button>
      </form>
      {submittedComment && (
        <div className="mt-6 p-4 bg-white border border-green-700 rounded max-w-md">
          <h3 className="font-semibold mb-2">Your Comment Submitted:</h3>
          <p><strong>Name:</strong> {submittedComment.fullname}</p>
          <p><strong>Email:</strong> {submittedComment.useremail}</p>
          <p><strong>Comment:</strong> {submittedComment.comment}</p>
        </div>
      )}
    </div>
  );
}
