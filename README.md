# IgrGrid および IgrPaginator – 日本語にローカライズする [2026年版]

Ignite UI for React の `IgrGrid` と `IgrPaginator` を、`igniteui-i18n-resources` パッケージを使って日本語で表示するサンプルです。

`IgrGrid` や `IgrPaginator` は、既定では英語で表示されます。`igniteui-i18n-resources` パッケージには、各言語のリソース文字列が収録されています。このうち日本語のリソース文字列 `ResourceStringsJA` を `registerI18n` 関数で登録し、表示言語を "ja" にすると、アプリケーション内の Ignite UI コンポーネントがまとめて日本語で表示されます。コンポーネントごとにリソース文字列を設定する必要はありません。

詳しい解説は、KB 記事「[IgrGrid および IgrPagenator – 日本語にローカライズする [2026年版]](https://kb.jp.infragistics.com/?p=19038)」を参照してください。

## ポイント

- [src/main.tsx](src/main.tsx) では、アプリケーションの起動時に `registerI18n(ResourceStringsJA, "ja")` を呼び出して、日本語のリソース文字列を "ja" として登録しています。日本語で表示するには、この登録が必須です。
- 表示に使われる言語は、まず、ページの `<html>` 要素の `lang` 属性で決まります。[index.html](index.html) で `lang="ja"` と書いておけば、登録した日本語の文字列で表示されます。
- このサンプルでは、`index.html` の `lang` 属性は "en" のままにして、[src/main.tsx](src/main.tsx) で `setCurrentI18n("ja")` を呼び出し、コードから表示言語を "ja" に設定しています。
- [src/App.tsx](src/App.tsx) では、Excel スタイル フィルターを有効にした `IgrGrid` に `IgrPaginator` を配置しています。日本語化のために、これらのコンポーネント側で設定することはありません。
- 日本語化する前の状態は、2 つ目のコミットで確認できます。3 つ目のコミットが、日本語化する変更です。

## 実行方法

Node.js (バージョン 20.19 以降、または 22.12 以降) をインストールした環境で、次のコマンドを実行します。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
