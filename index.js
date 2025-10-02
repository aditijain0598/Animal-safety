import Head from 'next/head'

export default function Home() {
  return (
    <div style={{fontFamily:'Inter, sans-serif',padding:24,maxWidth:1000,margin:'0 auto'}}>
      <Head>
        <title>Animal Safety Program - CSV Belleville</title>
      </Head>
      <header style={{textAlign:'center'}}>
        <h1 style={{fontSize:36,color:'#1f2937'}}>🐾 Animal Safety Program</h1>
        <p style={{color:'#4b5563',fontSize:18}}>Helping kids learn to respect and care for animals safely through fun, interactive education.</p>
      </header>
      <main style={{marginTop:24}}>
        <section style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,alignItems:'center'}}>
          <div>
            <h2>What Kids Will Learn</h2>
            <ul>
              <li><b>Safe Interaction Basics</b> — Greeting dogs, reading body language, safe handling.</li>
              <li><b>Building Confidence</b> — Overcoming fear with guided practice and therapy dogs.</li>
              <li><b>Practical Application</b> — Safety at home, in public, and school visits.</li>
            </ul>
          </div>
          <div>
            <img src="/images/therapy-dogs-hero.jpg" alt="therapy dogs" style={{width:'100%',borderRadius:12,boxShadow:'0 6px 18px rgba(0,0,0,0.12)'}} />
          </div>
        </section>

        <section style={{marginTop:28}}>
          <h2>Partnerships</h2>
          <p>Delivered in collaboration with <b>St. John’s Therapy Dogs</b> and professional instructors.</p>
          <img src="/images/st-john-therapy-dogs.jpg" alt="partners" style={{width:'100%',borderRadius:12,marginTop:8}}/>
        </section>

        <section style={{marginTop:28}}>
          <h2>Future Development</h2>
          <p>We’re working to expand the program to include cats, farm animals, and wildlife safety.</p>
        </section>

        <section style={{marginTop:28,background:'#f3f4f6',padding:16,borderRadius:12}}>
          <h2>Get Involved</h2>
          <ul>
            <li><b>Vets & Clinics</b> — Share expertise, sponsor sessions.</li>
            <li><b>Pet Stores & Groomers</b> — Support via sponsorships and booths.</li>
            <li><b>Families & Schools</b> — Book sessions and access resources.</li>
          </ul>
        </section>

        <section style={{marginTop:28,textAlign:'center'}}>
          <button style={{padding:'12px 20px',borderRadius:999,background:'#ef4444',color:'#fff',border:'none',marginRight:12}}>Book a Program</button>
          <button style={{padding:'12px 20px',borderRadius:999,background:'#fff',color:'#111',border:'1px solid #d1d5db'}}>Become a Sponsor</button>
        </section>
      </main>
      <footer style={{marginTop:36,textAlign:'center',color:'#6b7280'}}>
        © Children's Safety Village Belleville
      </footer>
    </div>
  )
}
