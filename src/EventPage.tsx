import { useEffect, useState } from 'react';
import { supabase } from './lib/supabaseClient';

export default function EventPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      const { data } = await supabase.from('events').select('*');
      setEvents(data || []);
    };
    fetchEvents();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>🎉 예정된 이벤트</h1>
      <hr />
      {events.length === 0 ? (
        <p>등록된 이벤트가 없습니다. Supabase에서 데이터를 넣어보세요!</p>
      ) : (
        events.map(e => (
          <div key={e.id} style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
            <h3>{e.title}</h3>
            <p>📍 {e.location}</p>
          </div>
        ))
      )}
    </div>
  );
}
