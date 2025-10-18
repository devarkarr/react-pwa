import { Pagination, A11y } from 'swiper/modules'

import { Swiper, SwiperSlide } from 'swiper/react'
import Img from '@/assets/image.png'
// @ts-ignore
import 'swiper/css'
// @ts-ignore
import 'swiper/css/pagination'
import { Button } from '@/components/ui/button'

const Hero = () => {
  return (
    <>
      <Swiper
        // install Swiper modules
        modules={[Pagination, A11y]}
        spaceBetween={20}
        slidesPerView={1}
        pagination={{ clickable: true }}
        onSwiper={(swiper) => console.log(swiper)}
        onSlideChange={() => console.log('slide change')}
        style={{
          overflow: 'visible',
        }}
      >
        {new Array(4).fill(0).map((_, idx) => (
          <SwiperSlide key={idx}>
            <div className="flex items-center  p-4 rounded-xl shadow-sm w-full gap-3">
              <div>
                <p className="text-lg font-extrabold">New Collection</p>
                <p className="text-muted-foreground mt-0.5 text-sm font-medium">
                  Discount 50% for the first transaction
                </p>
                <Button size="sm" className="mt-2.5 text-sm">
                  Shop Now
                </Button>
              </div>
              <img className="size-[30%] object-cover" src={Img} alt="" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  )
}

export default Hero
