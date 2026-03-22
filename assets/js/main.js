document.addEventListener('DOMContentLoaded', () => {
    // 1. スクロール時のヘッダーの背景色切り替え
    const header = document.getElementById('header');
    
    // スクロールイベントを監視
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            // スクロールされたら .scrolled クラスを付与（白背景にする）
            header.classList.add('scrolled');
        } else {
            // トップに戻ったらクラスを外す（透明に戻す）
            header.classList.remove('scrolled');
        }
    });

    // リロード時にも位置に応じてヘッダーの色を適用する
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    }

    // 2. スクロールアニメーション (画面に入ったらふわっと表示する機能)
    // .slide-in-bottom というクラスを持つすべての要素を取得
    const fadeElements = document.querySelectorAll('.slide-in-bottom');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // 要素が画面の下から10%見えたら
            if (entry.isIntersecting) {
                // .visible クラスを追加してアニメーションを実行
                entry.target.classList.add('visible');
                // 一度表示されたら監視を解除する
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // 10%見えたら発火
        rootMargin: "0px 0px -50px 0px" // 少し早めに発火させるための設定
    });

    // 取得した要素一つ一つに対して監視を開始する
    fadeElements.forEach(el => observer.observe(el));
});
