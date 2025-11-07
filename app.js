// ページの読み込みが完了したら実行
document.addEventListener('DOMContentLoaded', () => {

    // HTMLの要素を取得
    const stopwatchElement = document.getElementById('stopwatch');
    const controlButton = document.getElementById('controlButton'); 
    const resultElement = document.getElementById('result');

    let startTime;       
    let intervalId;      
    let finalTime = 0;
    let state = 'idle'; 

    // ストップウォッチを開始する関数
    function startStopwatch() {
        startTime = Date.now();
        
        setTimeout(() => {
            if (state === 'running') { 
                stopwatchElement.textContent = '11.11秒ドンピシャでとめよう！！';
                resultElement.textContent = `カウント進行中！！`;
                stopwatchElement.classList.add('prompt-message');
            }
        }, 3000); 

        intervalId = setInterval(() => {
            const elapsedTime = Date.now() - startTime;
            finalTime = elapsedTime; 
            
            if (elapsedTime <= 3000) {
                stopwatchElement.textContent = (elapsedTime / 1000).toFixed(2);
            }
            
        }, 10);
    }

// ストップウォッチを停止する関数
    function stopStopwatch() {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null; 
            
            // 最終タイム（"11.11" のような文字列）を取得
            const finalSeconds = (finalTime / 1000).toFixed(2);
            
            // 判定のため、文字列を数値（小数）に変換
            const finalSecondsValue = parseFloat(finalSeconds);
            
            let judgeText = ''; // 判定結果のテキスト
            
            // 10.91秒以上 かつ 11.31秒以下 の場合
            if (finalSecondsValue >= 10.91 && finalSecondsValue <= 11.31) {
                judgeText = '成功！ 🎉';
            } else {
                judgeText = '失敗... 😢';
            }
            
            // ★↓ここから誤差の計算を追加↓★
            
            const targetTime = 11.11;
            // 誤差を計算 (例: 11.15秒なら +0.04, 11.00秒なら -0.11)
            const error = finalSecondsValue - targetTime;
            
            // 誤差を小数点以下2桁の文字列にし、符号（+または-）を付ける
            let errorText = error.toFixed(2);
            if (error >= 0) {
                errorText = '+' + errorText; // プラスの場合も符号を明記
            }
            
            // 結果表示エリアにタイム、誤差、判定結果を表示
            resultElement.textContent = `誤差 ${errorText}秒で${judgeText}`;
            
            // ★↑ここまで誤差の計算を追加↑★

            controlButton.textContent = 'リセット(enter)';
            
            // 最終タイムを（上の領域にも）再表示
            stopwatchElement.textContent = finalSeconds;
            stopwatchElement.classList.remove('prompt-message');
        }
    }
    
    // リセット（初期化）する関数
    function resetStopwatch() {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
        
        finalTime = 0;
        state = 'idle';
        
        stopwatchElement.textContent = '0.00';
        stopwatchElement.classList.remove('prompt-message'); 
        // 案内文を初期状態に戻す
        resultElement.textContent = 'スペースキーでスタート';
        controlButton.textContent = 'スタート';
        controlButton.disabled = false; 
    }

    // スタート/ストップ/リセットを制御する関数
    function handleControl() {
        if (state === 'idle') {
            // スタート処理
            startStopwatch();
            state = 'running';
            controlButton.textContent = 'ストップ(space)';
            resultElement.textContent = ''; 
            stopwatchElement.textContent = '0.00'; 
            
        } else if (state === 'running') {
            // ストップ処理
            stopStopwatch();
            state = 'stopped';
            
        } else if (state === 'stopped') {
            // リセット処理
            resetStopwatch();
        }
    }

    // ボタンクリック時の処理
    controlButton.addEventListener('click', handleControl);

    // キーが押されたときの処理
    document.addEventListener('keydown', (event) => {
        
        if (event.code === 'Space') {
            event.preventDefault(); 
            if (state === 'idle' || state === 'running') {
                handleControl();
            }
        }
        
        if (event.code === 'Enter' && state === 'stopped') {
            handleControl(); 
        }
    });
});