const postData = () => {
  return fetch("https://test-99080-default-rtdb.firebaseio.com/goods.json", {
      method: 'POST',
      body: JSON.stringify({
		title: "Майнкрафт",
		price: 228,
		sale: true,
		img: "https://cdn1.ozone.ru/multimedia/c400/1023547851.jpg",
		category: "Игры и софт"
	}),
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
      },
    })
    .then(res => res.json())
}

export default postData