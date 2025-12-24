import React from 'react'
import HTMLFlipBook from 'react-pageflip'
import './Book.css'
import logo from './image.png'
import logo1 from './py.webp'
import logo2 from './ht.png'
import logo3 from './cs.webp'
import logo4 from './java.webp'
import logo11 from './mee.jpeg'
import logo5 from './s.jpeg'
import logo6 from './raji.jpeg'
import logo7 from './gg.webp'
import logo8 from './dir.webp'
import logo9 from './ma.webp'


const Book = () => {
    


  return (
    <>
        <HTMLFlipBook height={400} width={350} size='fixed'showCover={true}>
            <div className="page">
                <div className="content1">
                    <img src={logo} alt="" />
                     <h1>About</h1>
                </div>
            </div>
             <div className="page">
                <div className="content2">
                    <img src={logo11}alt="" />
                    <p>Hii i am Arun from madurai Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo similique eveniet eum, soluta doloribus maiores expedita excepturi dolores sed molestias optio asperiores eligendi repellat adipisci voluptatibus impedit nobis officia mollitia?</p>
                    
                </div>
            </div>
             <div className="page">
                <div className="content3">
                    <h1>SKills</h1>
                    <div className='aa'>
                    <img src={logo1} alt=""  />
                    <img src={logo2} alt="" />
                     <img src={logo3} alt="" />
                      <img src={logo4} alt="" />
                </div>
                </div>
            </div>
             <div className="page">
                <div className="content4">
                    <img src={logo5} alt="" />
                </div>
               
            </div>
             <div className="page">
                <div className="content5">
                    <h1>SIDD AHMED</h1>
                    <p>Meeting you, sir, has made me extremely happy. It is one of the most meaningful moments of my life. You are the person who inspires me the most, and just as you told me, I've been improving my communication skills every day.</p>
                </div>
            </div>
             <div className="page">
                <div className="content6">
                    <img src={logo7} alt="" />
                    
                </div>
            </div>
             <div className="page">
                <div className="content7">
                    <h1>Dream Job</h1>
                    <p>Google was founded on September 4, 1998, by American computer scientists Larry Page and Sergey Brin. Together, they own about 14% of its publicly listed shares and control 56% of its stockholder voting power through super-voting stock. The company went public via an initial public offering (IPO) in 2004. In 2015, Google was reorganized as a wholly owned subsidiary of Alphabet Inc. Google is Alphabet's largest subsidiary and is a holding company for Alphabet's internet properties and interests. Sundar Pichai was appointed CEO of Google on October 24, 2015, replacing Larry Page, who became the CEO of Alphabet. On December 3, 2019, Pichai also became the CEO of Alphabet.</p>
                </div>
                
                
            </div>
              <div className="page">
                <div className="content8">
                    <img src={logo8} alt="" />
                </div>
            </div>
             <div className="page">
                <div className="content9">
                    <h1>Cinema Interest</h1>
                    <p>A film director is a person who controls the artistic and dramatic aspects of a film production, visualizing the screenplay while guiding the film crew and actors to fulfill their creative vision.
 They are responsible for shaping the creative elements of a film into a cohesive final product, overseeing all aspects of production from pre-production to post-production.
 This includes selecting cast members, conducting rehearsals, directing the work of the cast and crew, and collaborating with cinematographers, producers, sound engineers, and editors to ensure the final film aligns with their overall vision.</p>
                </div>
                
            </div>
            <div className="page">
                <div className="content98">
                    <img src={logo9} alt="" />
                </div>
            </div>
            <div className="page">
                <div className="content99">
                    <h1>Native</h1>
                    <p>Madurai is a major city in the Indian state of Tamil Nadu, serving as the administrative headquarters of Madurai District and the cultural capital of the state.
 Located on the banks of the Vaigai River, it is one of the oldest continuously inhabited cities in India and South Asia, with a documented history spanning over 2,500 years.
 The city is believed to have been established in the 3rd century BCE and is mentioned in ancient texts by Greek ambassador Megasthenes and Mauryan minister Kautilya.
 It was the capital of the Pandyan Kingdom for centuries and hosted the third Tamil Sangam, a major literary assembly of Tamil scholars.</p>
                </div>
            </div>
           
             <div className="page">
                <div className="content10">
                    <h2>This is the</h2>
                    <h1>"END"</h1>
                </div>
            </div>
            

        </HTMLFlipBook>
    </>
  )
}

export default Book
