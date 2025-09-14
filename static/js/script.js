document.addEventListener('DOMContentLoaded', () => {
    const apiGatewayUrl = 'https://5ftak6mem9.execute-api.us-east-1.amazonaws.com/Dev/simpleStockPriceCheck';//'YOUR_API_GATEWAY_URL'; // ここにAPI GatewayのエンドポイントURLを入力します

    fetch(apiGatewayUrl) // GETリクエストを送信
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json(); // JSON形式に変換
        })
        .then(data => {
            const dataContainer = document.getElementById('data-container');
            dataContainer.innerHTML = JSON.stringify(data, null, 2); // JSONデータを整形して表示
            // もしくは、特定のキーを使って表示
            // if (data && data.items) {
            //     dataContainer.innerHTML = data.items.map(item => `<div>${item.name}: ${item.value}</div>`).join('');
            // }
        })
        .catch(error => {
            const dataContainer = document.getElementById('data-container');
            dataContainer.innerHTML = `Error: ${error.message}`;
            console.error('Fetch error:', error);
        });
});