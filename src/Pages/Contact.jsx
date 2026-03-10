
import { useParams } from 'react-router'

const Contact = () => {
  const params = useParams()
  console.log(params.id);
  

  return (
    <>
    {
      params.id == 1 ?
     
      <>
    <h1>Pleas Enter Your Name.......</h1>
    <h1>Pleas Enter Your Email{ params.id}</h1>
      </>

  :
    <h1> Your Pages Not Avalabel🤦‍♂️</h1>
    }
 
    </>
  )
}

export default Contact