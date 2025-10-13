import React from 'react'
import Banner from './Banner'
import Service from './Service'
import About from './About'
import ProjectContact from './ProjectContact'
import Blog from './Blog'
import Team from './Team'
import Feedback from './Feedback'
import Googlepartner from './Googlepartner'
import Digitalinnovation from './Digitalinnovation'

const Home = () => {
    return (
        <>
          <Banner/>
          <Service/>
          <About/>
          <Googlepartner/>
          <Digitalinnovation/>
          <Feedback/>
          <Team/>
          <Blog/>
          <ProjectContact/>
        </>
    )
}

export default Home
