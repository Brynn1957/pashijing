# 水晶花消消乐 安卓版

一个全屏 WebView 外壳：编译时把 `../shuijinghua/` 里的游戏文件拷进 APK，
运行时从安装包内读取，断网也能玩。

## 编译

需要 JDK 17+、Android SDK（platform 35、build-tools 35）和 Gradle 8.9+。

```
echo "sdk.dir=/path/to/android-sdk" > local.properties
gradle assembleRelease
```

签名用 `keystore/shuijinghua.jks`（不入库，请自己保管；同一个签名才能覆盖安装升级、保留进度）。
没有它时可以新建一个：

```
keytool -genkeypair -keystore keystore/shuijinghua.jks -alias shuijinghua -keyalg RSA -keysize 2048 -validity 36500
```

密码通过环境变量 `SJH_KS_PASS` 传入。
