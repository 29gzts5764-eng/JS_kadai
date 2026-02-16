//プログレスバー
const getScrollPercent = () => {
    //スクロール量
    const scrolled = window.scrollY;
    //ページ全体の高さ
    const pageHeight = document.documentElement.scrollHeight;
    //表示領域の高さ
    const viewHeight = document.documentElement.clientHeight;
    //スクロールの割合
    const percentage =scrolled / (pageHeight - viewHeight) * 100;

    document.querySelector('#bar').style.width = `${percentage}%`;
}
window.addEventListener('scroll', getScrollPercent);


const menu = document.querySelector('#menu');
const lists = [
    {
        name: 'バニラ',
        img: 'vanilla.jpg',
        price: 200,
        button: '購入'
    },
    {
        name: 'ピスタチオ',
        img: 'pistachio.jpg',
        price: 200,
        button: '購入'
    },
    {
        name: 'コーヒー',
        img: 'coffee.jpg',
        price: 200,
        button: '購入'
    },
    {
        name: 'ラズベリー',
        img: 'raspberry.jpg',
        price: 200,
        button: '購入'
    },
    {
        name: 'レモン',
        img: 'lemon.jpg',
        price: 200,
        button: '購入'
    },
    {
        name: 'チョコレート',
        img: 'chocolate.jpg',
        price: 200,
        button: '購入'
    },
];
for (let i = 0; i < lists.length; i++){
    const content =
    `<div>
        <img src="images/${lists[i].img}" alt="">
        <h2>${lists[i].name}</h2>
        <p>${lists[i].price}円</p>
        <button class="buy" disabled>${lists[i].button}</button>
    </div>`;
    menu.insertAdjacentHTML('beforeend', content);
}


//チェックを押すと購入可能に
const isAgreed = document.querySelector('#check');
const buttons = document.querySelectorAll('.buy');

isAgreed.addEventListener('change', () => {
    buttons.forEach(btn => {
        btn.disabled = !isAgreed.checked;
    });
});