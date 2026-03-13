import { useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient'

function App() {
  const [posts, setPosts] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [category, setCategory] = useState('자유')

  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) console.error('목록 로드 실패:', error.message)
    else setPosts(data || [])
  }

  useEffect(() => { fetchPosts() }, [])

  const handleSave = async () => {
    if (!title || !body) return alert('제목과 내용을 입력해주세요!')

    const { error } = await supabase
      .from('posts')
      .insert([{ 
        title, 
        body, 
        category, 
        // ⚠️ 이 부분이 핵심입니다! 실제 UUID 형식의 임시값을 넣습니다.
        author_id: '00000000-0000-0000-0000-000000000000' 
      }])

    if (error) {
      alert('저장 실패: ' + error.message)
    } else {
      alert('게시글이 작성되었습니다!')
      setTitle('')
      setBody('')
      fetchPosts()
    }
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#3ecf8e' }}>📝 게시글 작성 Learning Slice</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h3>새 게시글 작성</h3>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="제목 (Post Title)" style={{ padding: '10px' }} />
        <textarea value={body} onChange={e => setBody(e.target.value)} placeholder="본문 (Post Content)" style={{ padding: '10px', minHeight: '120px' }} />
        <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding: '10px' }}>
          <option value="자유">자유</option>
          <option value="공지">공지</option>
          <option value="질문">질문</option>
        </select>
        <button onClick={handleSave} style={{ padding: '12px', backgroundColor: '#3ecf8e', color: 'white', fontWeight: 'bold' }}>
          Submit Post
        </button>
      </div>
      <hr />
      <h2>최신 게시글 목록</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {posts.map(post => (
          <div key={post.id} style={{ padding: '15px', border: '1px solid #eee', borderRadius: '8px' }}>
            <span style={{ fontSize: '12px', background: '#f0f0f0', padding: '2px 6px' }}>{post.category}</span>
            <h3 style={{ margin: '10px 0' }}>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
