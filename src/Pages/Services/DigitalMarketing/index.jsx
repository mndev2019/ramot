import React from 'react'
import arrow from '../../../assets/Images/arrow.svg'
import star from '../../../assets/Images/star.svg'

import CompanyDM from './CompanyDM'
import Tools from './Tools'
import BusinessNeedsDM from './BusinessNeedsDM'
import ContactDM from './ContactDM'

import AboutDigitalMarketing from './AboutDigitalMarketing'

const DigitalMarketing = () => {
    return (
        <>
            <section className='banner flex items-center justify-center py-40  text-[#001D08] lg:text-[45px] md:text-[35px] text-[28px] font-[700] relative overflow-hidden'>
                <img src={arrow} className='absolute bottom-[-53px] right-[19px] arrow-zoom md:h-auto h-[200px] ' />
                <img src={star} className='absolute left-[20%] top-[38px] upDown-top ' />
                <h2>Digital Marketing</h2>
            </section>
          
            <AboutDigitalMarketing/>
            <CompanyDM />
            <Tools/>
            <BusinessNeedsDM/>
            <ContactDM/>
        </>
    )
}

export default DigitalMarketing
