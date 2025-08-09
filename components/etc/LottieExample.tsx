'use client';

import { useState, useEffect } from 'react';
import LottieAnimation from './LottieAnimation';
import { loadLottieAnimation, LOTTIE_PATHS } from '@/lib/lottie-loader';

export default function LottieExample() {
  const [loadingAnimation, setLoadingAnimation] = useState<any>(null);
  const [successAnimation, setSuccessAnimation] = useState<any>(null);

  useEffect(() => {
    // 로티 파일들을 로드
    const loadAnimations = async () => {
      const loading = await loadLottieAnimation(LOTTIE_PATHS.LOADING);
      const success = await loadLottieAnimation(LOTTIE_PATHS.SUCCESS);
      
      setLoadingAnimation(loading);
      setSuccessAnimation(success);
    };

    loadAnimations();
  }, []);

  return (
    <div className="flex flex-col items-center gap-8 p-8">
      <h2 className="text-2xl font-bold">로티 애니메이션 예시</h2>
      
      {/* 로딩 애니메이션 */}
      {loadingAnimation && (
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-4">로딩 애니메이션</h3>
          <LottieAnimation
            animationData={loadingAnimation}
            style={{ width: 200, height: 200 }}
            loop={true}
            autoplay={true}
          />
        </div>
      )}

      {/* 성공 애니메이션 */}
      {successAnimation && (
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-4">성공 애니메이션</h3>
          <LottieAnimation
            animationData={successAnimation}
            style={{ width: 200, height: 200 }}
            loop={false}
            autoplay={true}
            onComplete={() => console.log('성공 애니메이션 완료!')}
          />
        </div>
      )}

      {/* 로티 파일이 없을 때의 안내 */}
      {!loadingAnimation && !successAnimation && (
        <div className="text-center p-8 bg-gray-100 rounded-lg">
          <p className="text-gray-600 mb-4">
            로티 파일을 <code className="bg-gray-200 px-2 py-1 rounded">public/lottie/</code> 폴더에 추가해주세요.
          </p>
          <p className="text-sm text-gray-500">
            예: loading.json, success.json, error.json 등
          </p>
        </div>
      )}
    </div>
  );
} 