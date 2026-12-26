## Reserve-Sys
[reserve-sys-sqlite](https://github.com/Benjuwan/reserve-sys-sqlite)リポジトリの派生ver（`prisma`×`postgreSQL`）    
任意の部屋数を用意するとともに、各部屋ごとの予約を視覚的に把握及び管理・編集できる「会議室予約システムUI」です。  
`prisma`×`postgreSQL(vercel)`で予約内容を管理しています。  

- `src/app/types/rooms-atom.ts`  
部屋数と予約可能時間の設定ファイル。変更・修正するたびにビルドすること（※残っている予約データに注意）

### 仕様紹介
以下の仕様に関しては[reserve-sys-sqlite](https://github.com/Benjuwan/reserve-sys-sqlite)リポジトリと同様です。    

- 予約内容の重複禁止  
他の方が先に予約している場合は受け付けません。
- 予約時間外は受付不可  「`timeBlockBegin`時～`timeBlockEnd`時（※）」の時間帯で予約できます。各部屋ごとのタイムテーブルには当日分の予約内容が反映されます。  
※：`src/app/types/rooms-atom.ts`の`timeBlockBegin`と`timeBlockEnd`から値を取得
- 過去の予約内容は随時削除  当日以前の過去予約内容は削除（※）されます。  
※：`src/components/schedule/calendar/hooks/useRemovePastSchedule.ts`での`deleteReservation`処理にて実行

#### 予約方法
<img width="948" alt="スケジュール欄の日付にあるアイコンをクリック" src="https://github.com/user-attachments/assets/38353bee-9797-4b3d-a228-70ec86d01b84" />

- スケジュール欄の日付にあるアイコンをクリック

---
<img width="916" alt="表示されたフォーム内の所定項目を選択及び入力" src="https://github.com/user-attachments/assets/8401cc6b-8379-4afb-beff-29a13f8857c2" />

- 表示されたフォーム内の所定項目を選択及び入力

---
<img width="817" alt="登録完了" src="https://github.com/user-attachments/assets/50cf9e66-6519-453a-b325-f67e5a7c4e7a" />

- 登録完了

#### 予約内容の変更
<img width="816" alt="スケジュール欄の日付にある編集したいタスクをクリックすると上記画面が表示される" src="https://github.com/user-attachments/assets/fb824b3a-98a1-49f4-bc5c-b3149d2e20b3" />

- スケジュール欄の日付にある**編集したいタスクをクリック**すると上記画面が表示される

---
<img width="802" alt="表示されたフォーム内の所定項目を選択及び入力（編集）" src="https://github.com/user-attachments/assets/b91c0144-22fe-45de-b387-3ab4702c635a" />

- 表示されたフォーム内の所定項目を選択及び入力（編集）

---
<img width="804" alt="06" src="https://github.com/user-attachments/assets/426a007f-560b-4792-a674-fe07986a98c2" />

- 編集完了

---

## 技術構成
- @eslint-react/eslint-plugin@5.30.10
- @eslint/js@10.0.1
- @next/eslint-plugin-next@16.5.3
- @prisma/orm-family-sql@8.0.1
- @prisma/orm-framework@8.0.1
- @prisma/orm-postgres@8.0.1
- @prisma/orm-target-postgres@8.0.1
- @prisma/orm-toolchain@8.0.1
- @types/node@26.6.12
- @types/pg@8.23.1
- @types/react-dom@19.3.0
- @types/react@19.3.4
- @types/uuid@10.0.0
- dotenv@18.0.10
- eslint-plugin-react-hooks@7.1.1
- eslint@10.17.0
- globals@17.15.1
- jotai@3.1.1
- next@16.5.3
- pg@8.23.1
- prisma@8.0.1
- react-dom@19.3.1
- react@19.3.1
- temporal-polyfill@1.0.9
- typescript-eslint@8.77.0
- typescript@6.0.3
- uuid@14.0.3

> [!NOTE]
> `package.json` の `overrides` による間接依存の上書き（親パッケージが修正版に追従し次第、該当エントリを削除する方針）
> - `postcss`（`^8.5.18`）：`next@16.5.3` が `postcss@8.5.23` を参照しているため上書き維持
> - `tar`（`^8.2.1`）：`prisma@8.0.1 > @prisma/compute-sdk@0.53.0 > @vercel/nft@1.11.18 > @mapbox/node-pre-gyp@2.0.3` が `tar@^7.4.0`（override 前解決版 `7.5.24`）を参照しており high 脆弱性（`tar <=8.0.1`）が発生するため、`^8.2.1` へ上書き

---

> [!NOTE]
> - Prisma Contract を更新  
> **各種ライブラリのアップデート・アップグレードを行った後に`prisma`起因で立ち上がらなかったり、ビルドできなかったり**する場合  
> 以下のコマンドで Prisma Contract（`src/generated/contract.json`, `contract.d.ts`）を再生成して対応する
```bash
npx prisma contract emit
```

---

> [!NOTE]
> - `npm audit`で定期的に脆弱性のチェックを行う
> - `npm update`で定期的に（互換性を維持した）更新を行う
>   - `^`（キャレット：「指定されたバージョンからメジャーバージョンを変更しない範囲で最新のバージョンまでを許容」する機能を示す記号）が付いていても油断せず定期的にチェックする  例：`"next": "^14.2.12"`の場合、14.2.12以上 15.0.0未満のバージョンが許容される
> - `npm outdated`で表示される`Current`と`Wanted`の内容が等しいのが望ましい
> - 特定ライブラリを最新にするには`npm install ライブラリ名@latest`コマンドを実行する

---

### Vercel / prisma
1. Vercel に当該`GitHub`リポジトリをリンク（デプロイ）
2. Vercel ダッシュボード内の[`Storage`]でデータベースを作成
3. `prisma`（Prisma 8 / `@prisma/orm-postgres`）の設定を行う
 - Prisma 8 関連パッケージのインストール（※インストールしていない場合）
 ```bash
 # Prisma CLI（devDependencies）と PostgreSQL 向け ORM ランタイムをインストール
 npm install -D prisma @types/pg
 npm install @prisma/orm-postgres @prisma/orm-framework @prisma/orm-toolchain @prisma/orm-family-sql @prisma/orm-target-postgres pg temporal-polyfill
 ```

 - Contract（`src/generated/contract.json`, `src/generated/contract.d.ts`）の生成
 ```bash
 npx prisma contract emit
 ```

> [!NOTE]  
> - `prisma`（Prisma 8）の更新（アップデートコマンド）
> ```bash
> npm i --save-dev prisma@latest
> npm i @prisma/orm-postgres@latest @prisma/orm-framework@latest @prisma/orm-toolchain@latest @prisma/orm-family-sql@latest @prisma/orm-target-postgres@latest
> ```

4. `.env`, `.env.local`の設定をはじめ、Vercel での環境変数の設定も行う
- `.env`  
`.env`は`npx prisma studio`の実行（`prisma studio`の起動）に必要なので用意する。  ※`prisma studio`は`GUI`でテーブル操作できる`prisma`の機能の一つ。`GUI`でパパっと手っ取り早くテーブル操作したい場合に便利です。    

`DATABASE_URL`は[ Vercel ダッシュボード]-[当該プロジェクト名]-[Storage]ページの`Quickstart`欄で確認する
```
DATABASE_URL=postgres://...
```

- `.env.local`  
必要な各種環境変数の管理
```
# NEXT_PUBLIC を前置した環境変数は露出するので注意（今回は Route Handlers の APIエンドポイントのドメインとして使用）
NEXT_PUBLIC_API_URL="http://localhost:3000/"

# データベース（postgresql）に関わる各種環境変数は[ Vercel ダッシュボード]-[当該プロジェクト名]-[Storage]ページの Quickstart 欄で確認
```

5. `prisma`クライアントやスキーマ・設定ファイルの構成（Prisma 8）
- `prisma.config.ts` の設定（既存の `prisma/schema.prisma` を `prisma7Schema` 経由で読み込み、`src/generated` へ Contract を出力）
```ts
import 'dotenv/config';
import { definePrismaConfig } from 'prisma/config';
import {
    defineConfig as ormConfig,
    postgres18,
    postgresDriver,
    prisma7Schema,
} from '@prisma/orm-postgres/config';

export default definePrismaConfig({
    orm: ormConfig({
        contract: prisma7Schema('prisma/schema.prisma', {
            requiredCapabilities: [...postgres18, ...postgresDriver],
        }),
        output: 'src/generated',
        db: {
            connection: process.env['DATABASE_URL']!,
        },
    }),
});
```

- `prisma`クライアントの設定
  - `src/lib/prisma.ts`
```ts
import postgres, { type PostgresClient } from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from '@/generated/contract.d';
import contractJson from '@/generated/contract.json' with { type: 'json' };

const contract = contractFromJson<Contract>(contractJson);

const globalForPrisma = globalThis as unknown as {
  prisma: PostgresClient<Contract> | undefined;
};

const createPrismaClient = () => {
  const url = process.env['DATABASE_URL'];
  return postgres({
    contract,
    ...(url !== undefined && { url }),
  });
};

const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
```

- `prisma\schema.prisma`（スキーマ）の設定
```
generator client {
  provider = "prisma-client"
  output   = "../src/generated"
}

datasource db {
  provider = "postgresql"
}

// データベースの（ Reservation ）テーブル内容とリンクさせるための設定
model Reservation {
  id          String   @id @default(uuid()) // 主キーの指定（UUID）
  todoID      String                        // 日付 (yyyy/mm/d)
  todoContent String                        // 予約内容
  edit        Boolean  @default(false)
  pw          String                        // 編集可否パスワード
  person      String                        // 予約者／部署名
  rooms       String                        // 予約会議室名
  startTime   String                        // 開始時間 (hh:mm)
  finishTime  String                        // 終了時間 (hh:mm)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

### Vercel デプロイ時に`prisma`起因のエラー
- `prisma`起因のエラー  
Vercel の「`Node.js`の依存関係をキャッシュ」する働きや `src/generated/` の未生成によって、ビルド時に Contract 定義が最新化されない場合がある。

- 解決策  
`build`時に`prisma contract emit`で Contract（`src/generated/contract.json`, `contract.d.ts`）を生成するように設定する

```diff
{
  "scripts": {
    "dev": "next dev",
-   "build": "next build",
+   "build": "prisma contract emit && next build",
    ...
    ..
    .
  }
}
```

## 異なる開発環境（別PC）で作業する場合
前提として`.vercel`フォルダをはじめ、各種環境変数（`.env`, `.env.local`）の設定を行わなければならない。これらの設定を通じて Vercel（を通じて連携しているデータベース`postgresql`）に接続し、開発環境を整えることができる。  

1. [`Vercel CLI`](https://vercel.com/docs/cli)をインストール
```bash
npm i -g vercel
```
 - 上記コマンドを権限制限により実行できない（インストール許可がされない）場合は
   - windows  
   `vscode`のターミナルではなく`コマンドプロンプト`で実行してみる。それでもできない場合は以下に進む（`vscode`利用）
   - Mac  
     1. `vscode`を開いて`com/ctrl + shift + p`で表示される入力項目に`Shell`と打鍵し、`シェルコマンド:PATH内に'code'コマンドをインストールします`を選択。選択後は画面に表示されるフロー通り許可してインストールを進めていく。
     2. 以下のフローを進める
        - グローバルパッケージのインストール先ディレクトリを確認。通常`/usr/local`や`/usr/lib/node_modules`など管理者権限が必要な場所が表示される。
        ```bash
        npm config get prefix
        ```

        - グローバルパッケージのインストール先をユーザーディレクトリに変更。
        ```bash
        mkdir -p ~/.npm-global
        npm config set prefix '~/.npm-global'
        ```

        - 環境設定： `~/.zshrc`や`~/.bashrc`など、使用しているシェルの設定ファイル末尾に`export PATH=~/.npm-global/bin:$PATH`を追加。  `nano ~/.zshrc`で当該ファイルを開ける
        ```bash
        export PATH="$HOME/.yarn/bin:$HOME/.config/yarn/global/node_modules/.bin:$PATH"

        ## 以下を追加
        export PATH=~/.npm-global/bin:$PATH
        ```

        - 設定を反映
        ```bash
        source ~/.zshrc  # または ~/.bashrc
        ```

        - 再度インストールを試す
        ```bash
        npm i -g vercel
        ```

     3. Vercel へログイン
     ```bash
     vercel link
     ```

     ログイン種別（`GitHub`, `GitLab`, `Bitbucket`, `Email`など）を選択後、ターミナルに表示された指示通りに進めて（データベース連携している）当該プロジェクトを設定すると`.vercel`フォルダが生成される。用が済んだら以下でログアウトしておく。

     ```bash
     vercel logout
     ```

     4. 環境変数の設定  
     データベース接続に必要な環境変数を、 Vercel ダッシュボードで確認し、ローカル環境の`.env`, `.env.local`ファイルに設定。
     5. Vercel（を通じて連携しているデータベース`postgresql`）に接続
     6. Contract を生成し、必要に応じてマイグレーションを適用する
```bash
npx prisma contract emit
npx prisma db migrate
```

> [!NOTE]  
> - 上記フローを経ても予約登録機能が動かない場合  
> 異なる開発環境（別PC）に更新内容を反映させる場合の注意事項です。  
> 上記フローを経て、`git pull origin main`で当該リモートリポジトリと整合性を取ったのに**予約登録機能が動かない**場合は以下のコマンドを`ターミナル`で打つ。   WindowsPC でコマンドを実行した際に権限上のエラーが発生した場合は`コマンドプロンプト`で再度試してみる。
> ```bash
> # Prisma Contract を再生成して新しいスキーマを反映
> npx prisma contract emit
> ```

## データベースの仕様（テーブル）更新
登録内容を変更したい場合、以下フローを実行する必要がある。
- `prisma/schema.prisma`  `model`オブジェクトの内容を編集（登録内容を追加・削除）
- `prisma/schema.prisma`の`model`オブジェクト編集後、以下のコマンドをターミナルに打つ  
```bash
# Contract を再生成して新しいスキーマを反映
npx prisma contract emit

# マイグレーション計画の作成・適用
npx prisma migration plan
npx prisma db migrate
```

> [!NOTE]  
> - `prisma/dev.db-journal`  `dev.db-journal`という設定中のデータベース（今回は`postgresql`）の内部処理用ファイルが自動的に生成・削除されるが無視して構わない。  `dev.db-journal`は`postgresql`が自動的に管理する`postgresql`のトランザクションログファイルで、データベース操作の一時的な記録を保持している。

### その他の更新・修正が必要なファイル
※以下の更新・修正は本リポジトリにおいてのみ適用されるもので一般的なものではありません

- `src/app/components/schedule/todoItems/ts/todoItemType.ts`  登録内容の型情報を編集
- `src/app/components/schedule/todoItems/TodoForm.tsx`
  - `todoItems`ステートの初期値である`initTodoItems`オブジェクトを編集（オブジェクトに当該登録内容であるプロパティ・キーを追加・削除）
  - （変更した）当該登録内容に関する入力フォームを（`src/app/components/schedule/todoItems/utils`配下に）用意または調整
- `src/app/api/reservations/`配下の`Route Handlers`の登録内容を編集  
（※[前述のprismaデータベース更新フロー](#データベースの仕様テーブル更新)が済んでいないと進まないので注意）
  - `POST`, `PUT`に関する`data`オブジェクト内を編集（例：プロパティ・キーの追加など）  
  ※`data`オブジェクト編集後に型エラーが表示される場合は一旦`VSCode`を閉じてみる

## Vercel Postgres 関連情報
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)
- [Vercel Postgres Pricing](https://vercel.com/docs/storage/vercel-postgres/usage-and-pricing)
