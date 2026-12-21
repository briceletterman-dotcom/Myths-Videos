import cv2, numpy as np, sys
src, dst = sys.argv[1], sys.argv[2]
img = cv2.imread(src)                                  # 1152x2048 native
f = cv2.bilateralFilter(img, 5, 12, 3)
s = cv2.addWeighted(f, .3, img, .7, 0)                 # keep almost all detail
hsv = cv2.cvtColor(s, cv2.COLOR_BGR2HSV).astype(np.float32)
hsv[...,1] = np.clip(hsv[...,1]*1.08, 0, 255)
s = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)
g = cv2.GaussianBlur(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY), (0,0), 1.6)
e = cv2.GaussianBlur(cv2.Canny(g, 45, 110).astype(np.float32), (3,3), .7)/255*.5   # thin ink on shape edges
s = (s.astype(np.float32)*(1-e[...,None]) + np.array([38,28,28],np.float32)*e[...,None]).clip(0,255).astype(np.uint8)
s = cv2.resize(s, (s.shape[1]*2, s.shape[0]*2), interpolation=cv2.INTER_LANCZOS4)
s = cv2.addWeighted(s, 1.5, cv2.GaussianBlur(s, (0,0), 1.2), -.5, 0)  # unsharp
cv2.imwrite(dst, s, [cv2.IMWRITE_JPEG_QUALITY, 92])
