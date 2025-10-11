import React from 'react'
// Ergash
export default function Event() {
  return (
    <main>
    <section>
      <div className='container mx-auto'>
        <div>
          <h2 className='text-[#FF3F3A]'>Online lecture</h2>
          <h2 className='text-center'>
          Formation of the organizational structure of the company in the face of uncertainty
          </h2>
        </div>
        </div>
    </section>

    <section>
      <div className='container mx-auto'>
        <div>
          <div>
            <h2 className='font-bold'>
            We will talk about:
            </h2>
            <div className='py-[25px] flex'>
             <div className='flex'>
             <h1 className='text-red-600'>Theme 1.</h1> 
             <p>Aliquet lectus urna viverra in odio.</p>
             </div>
             <p>
             Nulla amet, sagittis potenti rhoncus sit. Elit lectus nec pulvinar aliquet donec enim, ornare. Lacus facilisi curabitur turpis varius mauris. Nisi, tempus risus, odio mi suscipit sed. Curabitur faucibus porttitor quis sem lacus, arcu feugiat facilisis. Commodo nunc orci vitae accumsan id.
             </p>
             <div className='flex'>
             <h1 className='text-red-600'>Theme 2.</h1> 
             <p>Orci commodo, viverra orci mollis ut euismod.</p>
             </div><div className='flex'>
             <h1 className='text-red-600'>Theme 3.</h1> 
             <p>Sagittis vitae facilisi rutrum amet mauris quisque vel.</p>
             </div><div className='flex'>
             <h1 className='text-red-600'>Theme 4.</h1> 
             <p>In id dolor quis nunc, urna hendrerit pharetra.</p>
             </div>
             <img src={rasm1} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section>
      <div className='container mx-auto'>
        <div>
          <img src={image} alt="" />
          <div>
          <p className="text-sm font-semibold">Speaker</p>
      <h2 className="text-2xl font-bold">Kathryn Murphy</h2>
      <p className="text-sm">Analyst and Marketing specialist in IT company</p>
      
      <p className="text-sm">
        Mattis adipiscing aliquam eu proin metus a iaculis faucibus. Tempus curabitur venenatis, 
        vulputate venenatis fermentum ante. Nisl, amet id semper semper quis commodo, consequat. 
        Massa rhoncus sit morbi odio. Sit maecenas nibh consectetur vel diam. Sem vulputate molestie 
        laoreet at massa sed pharetra. Ac commodo platea id habitasse proin. Nullam sit nec ipsum 
        posuere non. Nam vel aliquam tristique sollicitudin interdum quam.
      </p>
      <div>
        <img className="h-6" src={logo}   alt="" />
        <img className="h-6" src={logo1} alt="" />
        <img className="h-6" src={logo2} alt="" />
      </div>
          </div>
        </div>
      </div>
    </section>
  </main>
  )
}
