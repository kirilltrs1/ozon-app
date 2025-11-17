const getData = () => {
  return fetch('https://test-99080-default-rtdb.firebaseio.com/goods.json')
      .then((response) => {
        return response.json()
      })     
}  


export default getData
