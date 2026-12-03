

import Calculator from '../../Components/Calculator/Calculator'
import HomeEight from '../../Components/HomeEight/HomeEight'
import HomeFive from '../../Components/HomeFive/HomeFive'
import HomeOne from '../../Components/HomeOne/HomeOne'
import HomeSeven from '../../Components/HomeSeven/HomeSeven'
import HomeThree from '../../Components/HomeThree/HomeThree'
import HomeTwo from '../../Components/HomeTwo/HomeTwo'

const Home = () => {
  return (
    <div>
       <HomeOne />
       <HomeTwo />
       <HomeThree />
       <HomeFive />
       <Calculator/>
       <HomeSeven />
       <HomeEight/>
    </div>
  )
}

export default Home