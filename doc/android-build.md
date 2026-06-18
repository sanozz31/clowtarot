# ClowTarot 安卓打包链路(Capacitor）

把纯静态前端用 **Capacitor** 包成 Android APK。原生工程(`android/`)、`www/`、密钥均不入库,本文档用于在新机器或重置后复跑。

---

## 一、环境(一次性)

```bash
# JDK 21（用 formula,不需要 sudo；temurin@21 cask 需要密码,装不了)
brew install openjdk@21

# Android SDK command-line tools
brew install --cask android-commandlinetools

# 安装 SDK 组件 + 接受 license
export JAVA_HOME=/opt/homebrew/opt/openjdk@21
export ANDROID_HOME=/opt/homebrew/share/android-commandlinetools
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/platform-tools:$PATH"
yes | sdkmanager --sdk_root="$ANDROID_HOME" --licenses
sdkmanager --sdk_root="$ANDROID_HOME" "platform-tools" "platforms;android-35" "build-tools;35.0.0"
```

> npm 全局缓存(`~/.npm/_cacache`)里有历史 sudo 残留的 root 文件,装 npm 包时用 `--cache ./.npm-cache` 绕开。

## 二、Capacitor 依赖与配置(已在仓库)

- 依赖:`@capacitor/core` `@capacitor/android`(deps)、`@capacitor/cli` `@capacitor/assets`(devDeps)
- `capacitor.config.json`:`appId=com.sano.clowtarot`,`appName=今日库洛牌`,`webDir=www`
- `scripts/sync-web.sh`:把 `index.html/styles.css/app.js/config.js/assets` 同步到 `www/`
- npm 脚本:`sync:web` / `sync:android` / `build:android`

## 三、重建原生工程(若 `android/` 不存在)

```bash
npm install --cache ./.npm-cache
bash scripts/sync-web.sh
npx --cache ./.npm-cache cap add android
echo "sdk.dir=$ANDROID_HOME" > android/local.properties

# 图标(源:resources/icon.png,由 assets/icon.png 复制而来,需 ≥1024px)
mkdir -p resources && cp assets/icon.png resources/icon.png
npx --cache ./.npm-cache @capacitor/assets generate --android
```

重建后需手动补回 `android/app/build.gradle` 的两处改动:
1. `versionName "1.1.0"`(`versionCode` 每次发版 +1)
2. 顶部加载 keystore.properties + `signingConfigs.release` + `buildTypes.release` 引用签名:

```gradle
// 文件顶部,apply plugin 之后
def keystorePropertiesFile = rootProject.file("app/keystore.properties")
def keystoreProperties = new Properties()
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}

// android { } 内
signingConfigs {
    release {
        if (keystorePropertiesFile.exists()) {
            storeFile file(keystoreProperties['storeFile'])
            storePassword keystoreProperties['storePassword']
            keyAlias keystoreProperties['keyAlias']
            keyPassword keystoreProperties['keyPassword']
        }
    }
}
buildTypes {
    release {
        if (keystorePropertiesFile.exists()) { signingConfig signingConfigs.release }
        minifyEnabled false
        proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
    }
}
```

## 四、签名密钥（重要,务必备份）

`clowtarot-release.keystore`(项目根)+ `android/app/keystore.properties`(凭据,含明文密码),两者均 gitignore。

```bash
keytool -genkeypair -v -keystore clowtarot-release.keystore -alias clowtarot \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -storepass <密码> -keypass <密码> \
  -dname "CN=Sano, OU=ClowTarot, O=Sano, L=Hangzhou, ST=Zhejiang, C=CN"
```

`android/app/keystore.properties`:
```
storeFile=../../clowtarot-release.keystore
storePassword=<密码>
keyAlias=clowtarot
keyPassword=<密码>
```

> ⚠️ keystore 与密码一旦丢失,后续版本无法用同一签名升级覆盖安装。请离线备份。

## 五、打包

```bash
export JAVA_HOME=/opt/homebrew/opt/openjdk@21
export ANDROID_HOME=/opt/homebrew/share/android-commandlinetools
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/platform-tools:$PATH"

npm run build:android
# 等价于:sync:web → cap sync android → cd android && ./gradlew assembleRelease
```

产物:`android/app/build/outputs/apk/release/app-release.apk`

## 六、验证

```bash
# 签名证书(应为 release 证书,非 Android Debug)
$ANDROID_HOME/build-tools/35.0.0/apksigner verify --print-certs \
  android/app/build/outputs/apk/release/app-release.apk

# 包名 / 版本
$ANDROID_HOME/build-tools/35.0.0/aapt dump badging \
  android/app/build/outputs/apk/release/app-release.apk | grep -E "package|versionName"

# 安装到真机/模拟器
adb install android/app/build/outputs/apk/release/app-release.apk
```
