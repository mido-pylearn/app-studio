(()=>{var v=[{id:"html",ar:"HTML + CSS + JS",short:"HTML",note:"\u0645\u0644\u0641 \u0648\u0627\u062D\u062F \u064A\u0641\u062A\u062D \u0641\u064A \u0623\u064A \u0645\u062A\u0635\u0641\u062D \u0639\u0644\u0649 \u0637\u0648\u0644"},{id:"react",ar:"React",short:"React",note:"\u0643\u0648\u0645\u0628\u0648\u0646\u0646\u062A \u062C\u0627\u0647\u0632 \u062A\u062D\u0637\u0647 \u0641\u064A \u0645\u0634\u0631\u0648\u0639 React"},{id:"python",ar:"Python",short:"Python",note:"Flask + SQLite\u060C \u0623\u0648 \u0633\u0643\u0631\u0628\u062A \u0645\u0646 \u063A\u064A\u0631 \u0648\u0627\u062C\u0647\u0629"},{id:"node",ar:"Node.js",short:"Node",note:"Express + \u0645\u0644\u0641 JSON\u060C \u0623\u0648 \u0633\u0643\u0631\u0628\u062A"},{id:"go",ar:"Go",short:"Go",note:"\u0633\u064A\u0631\u0641\u0631 HTTP \u0628\u0627\u0644\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0642\u064A\u0627\u0633\u064A\u0629"},{id:"bash",ar:"Bash",short:"Bash",note:"\u0633\u0643\u0631\u0628\u062A \u0634\u0644 \u064A\u0634\u062A\u063A\u0644 \u0639\u0644\u0649 \u0644\u064A\u0646\u0643\u0633 \u0648\u0645\u0627\u0643"}],d=(e,t,r,n)=>({key:e,ar:t,en:r,type:"text",hint:n}),f=(e,t,r)=>({key:e,ar:t,en:r,type:"number"}),x=(e,t,r)=>({key:e,ar:t,en:r,type:"date"}),Y=(e,t,r)=>({key:e,ar:t,en:r,type:"bool"}),m=(e,t,r,n)=>({key:e,ar:t,en:r,type:"select",options:n}),u=[{id:"tasks",kind:"data",emoji:"\u2705",ar:"\u062A\u0637\u0628\u064A\u0642 \u0645\u0647\u0627\u0645",en:"Tasks",tagline:"\u062A\u0643\u062A\u0628 \u0627\u0644\u0645\u0647\u0645\u0629\u060C \u062A\u062D\u062F\u062F \u0623\u0648\u0644\u0648\u064A\u062A\u0647\u0627 \u0648\u0645\u064A\u0639\u0627\u062F\u0647\u0627\u060C \u0648\u062A\u0639\u0644\u0651\u0645 \u0639\u0644\u064A\u0647\u0627 \u0644\u0645\u0627 \u062A\u062E\u0644\u0635.",entityAr:"\u0645\u0647\u0645\u0629",entityEn:"Task",entityPluralEn:"tasks",fields:[d("title","\u0627\u0633\u0645 \u0627\u0644\u0645\u0647\u0645\u0629","Title","\u0645\u062B\u0627\u0644: \u0623\u0631\u0627\u062C\u0639 \u0627\u0644\u062F\u0631\u0633"),x("due","\u0627\u0644\u0645\u064A\u0639\u0627\u062F","Due date"),m("priority","\u0627\u0644\u0623\u0648\u0644\u0648\u064A\u0629","Priority",["\u0639\u0627\u0644\u064A\u0629","\u0645\u062A\u0648\u0633\u0637\u0629","\u0645\u0646\u062E\u0641\u0636\u0629"]),Y("done","\u062E\u0644\u0635\u062A","Done")],features:["\u0625\u0636\u0627\u0641\u0629 \u0645\u0647\u0645\u0629 \u0628\u0633\u0631\u0639\u0629 \u0645\u0646 \u063A\u064A\u0631 \u0645\u0627 \u062A\u0633\u064A\u0628 \u0627\u0644\u0635\u0641\u062D\u0629","\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0645\u0647\u0645\u0629 \u0643\u0640 \u062E\u0644\u0635\u062A \u0648\u0634\u0637\u0628\u0647\u0627","\u062A\u0631\u062A\u064A\u0628 \u062D\u0633\u0628 \u0627\u0644\u0623\u0648\u0644\u0648\u064A\u0629 \u0648\u0641\u0644\u062A\u0631 \u0644\u0644\u0645\u062A\u0628\u0642\u064A","\u0628\u062D\u062B \u0628\u0627\u0644\u0627\u0633\u0645 \u0648\u062D\u0641\u0638 \u062A\u0644\u0642\u0627\u0626\u064A \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632"],keywords:["\u0645\u0647\u0627\u0645","\u0645\u0647\u0645\u0647","\u0645\u0647\u0645\u0629","\u062A\u0627\u0633\u0643","\u062A\u0627\u0633\u0643\u0627\u062A","todo","task","tasks","checklist","\u0642\u0627\u0626\u0645\u0629 \u0645\u0647\u0627\u0645","\u062A\u0646\u0638\u064A\u0645 \u0648\u0642\u062A","\u0645\u0647\u0627\u0645 \u064A\u0648\u0645\u064A\u0629"]},{id:"notes",kind:"data",emoji:"\u{1F4DD}",ar:"\u062A\u0637\u0628\u064A\u0642 \u0645\u0644\u0627\u062D\u0638\u0627\u062A",en:"Notes",tagline:"\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0633\u0631\u064A\u0639\u0629 \u0628\u062A\u0635\u0646\u064A\u0641 \u0648\u0628\u062D\u062B\u060C \u0628\u062A\u062A\u0633\u062C\u0644 \u0639\u0644\u0649 \u0637\u0648\u0644.",entityAr:"\u0645\u0644\u0627\u062D\u0638\u0629",entityEn:"Note",entityPluralEn:"notes",fields:[d("title","\u0627\u0644\u0639\u0646\u0648\u0627\u0646","Title","\u0645\u062B\u0627\u0644: \u0641\u0643\u0631\u0629 \u0645\u0634\u0631\u0648\u0639"),d("body","\u0627\u0644\u0646\u0635","Body"),m("tag","\u0627\u0644\u062A\u0635\u0646\u064A\u0641","Tag",["\u0634\u062E\u0635\u064A","\u0634\u063A\u0644","\u062F\u0631\u0627\u0633\u0629","\u0623\u0641\u0643\u0627\u0631"])],features:["\u0643\u062A\u0627\u0628\u0629 \u0645\u0644\u0627\u062D\u0638\u0629 \u0628\u0639\u0646\u0648\u0627\u0646 \u0648\u0646\u0635 \u0648\u062A\u0635\u0646\u064A\u0641","\u0628\u062D\u062B \u0641\u064A \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u0627\u0644\u0646\u0635\u0648\u0635","\u0641\u0644\u062A\u0631 \u0628\u0627\u0644\u062A\u0635\u0646\u064A\u0641","\u062D\u0641\u0638 \u062A\u0644\u0642\u0627\u0626\u064A \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632"],keywords:["\u0645\u0644\u0627\u062D\u0638\u0627\u062A","\u0645\u0644\u0627\u062D\u0638\u0647","\u0646\u0648\u062A","\u0646\u0648\u062A\u0633","note","notes","\u0645\u0630\u0643\u0631\u0629","\u0645\u0630\u0643\u0631\u0627\u062A","\u0627\u0641\u0643\u0627\u0631","\u062F\u0641\u062A\u0631"]},{id:"expenses",kind:"data",emoji:"\u{1F4B8}",ar:"\u062A\u0637\u0628\u064A\u0642 \u0645\u0635\u0627\u0631\u064A\u0641",en:"Expenses",tagline:"\u062A\u0633\u062C\u0644 \u0643\u0644 \u0645\u0635\u0631\u0648\u0641 \u0628\u0646\u0648\u0639\u0647\u060C \u0648\u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u064A\u062C\u0645\u0639\u0644\u0643 \u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A.",entityAr:"\u0645\u0635\u0631\u0648\u0641",entityEn:"Expense",entityPluralEn:"expenses",fields:[d("title","\u0627\u0644\u0628\u064A\u0627\u0646","Description","\u0645\u062B\u0627\u0644: \u0639\u0634\u0627\u0621"),f("amount","\u0627\u0644\u0645\u0628\u0644\u063A","Amount"),m("category","\u0627\u0644\u0646\u0648\u0639","Category",["\u0623\u0643\u0644","\u0645\u0648\u0627\u0635\u0644\u0627\u062A","\u0641\u0648\u0627\u062A\u064A\u0631","\u062A\u0631\u0641\u064A\u0647","\u0623\u062E\u0631\u0649"]),x("date","\u0627\u0644\u062A\u0627\u0631\u064A\u062E","Date")],features:["\u062A\u0633\u062C\u064A\u0644 \u0645\u0635\u0631\u0648\u0641 \u0628\u0627\u0644\u0645\u0628\u0644\u063A \u0648\u0627\u0644\u0646\u0648\u0639 \u0648\u0627\u0644\u062A\u0627\u0631\u064A\u062E","\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0635\u0627\u0631\u064A\u0641 \u0628\u064A\u062A\u062D\u0633\u0628 \u0644\u0648\u062D\u062F\u0647","\u0641\u0644\u062A\u0631 \u0628\u0627\u0644\u0646\u0648\u0639 \u0648\u0634\u0647\u0631 \u0645\u0639\u064A\u0646","\u0628\u062D\u062B \u0628\u0627\u0644\u0628\u064A\u0627\u0646"],keywords:["\u0645\u0635\u0627\u0631\u064A\u0641","\u0645\u0635\u0631\u0648\u0641","\u0641\u0644\u0648\u0633","\u0645\u064A\u0632\u0627\u0646\u064A\u0629","\u0645\u064A\u0632\u0627\u0646\u064A\u0647","expense","expenses","budget","spending","\u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u0635\u0627\u0631\u064A\u0641"]},{id:"products",kind:"data",emoji:"\u{1F4E6}",ar:"\u062A\u0637\u0628\u064A\u0642 \u0645\u062E\u0632\u0648\u0646",en:"Inventory",tagline:"\u0645\u0646\u062A\u062C\u0627\u062A \u0628\u0623\u0633\u0639\u0627\u0631 \u0648\u0643\u0645\u064A\u0627\u062A\u060C \u0648\u062A\u0646\u0628\u064A\u0647 \u0644\u0645\u0627 \u0627\u0644\u0643\u0645\u064A\u0629 \u062A\u0642\u0644.",entityAr:"\u0645\u0646\u062A\u062C",entityEn:"Product",entityPluralEn:"products",fields:[d("name","\u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u062A\u062C","Name","\u0645\u062B\u0627\u0644: \u0634\u0627\u062D\u0646"),f("price","\u0627\u0644\u0633\u0639\u0631","Price"),f("qty","\u0627\u0644\u0643\u0645\u064A\u0629","Quantity"),m("category","\u0627\u0644\u0646\u0648\u0639","Category",["\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0627\u062A","\u0645\u0644\u0627\u0628\u0633","\u0623\u062F\u0648\u0627\u062A","\u0623\u062E\u0631\u0649"])],features:["\u0625\u0636\u0627\u0641\u0629 \u0645\u0646\u062A\u062C \u0628\u0633\u0639\u0631\u0647 \u0648\u0643\u0645\u064A\u062A\u0647","\u0642\u064A\u0645\u0629 \u0627\u0644\u0645\u062E\u0632\u0648\u0646 \u0628\u062A\u062A\u062D\u0633\u0628 \u0644\u0648\u062D\u062F\u0647\u0627","\u062A\u0646\u0628\u064A\u0647 \u0644\u0644\u0643\u0645\u064A\u0627\u062A \u0627\u0644\u0644\u064A \u062E\u0644\u0635\u062A","\u0628\u062D\u062B \u0628\u0627\u0644\u0627\u0633\u0645 \u0648\u0641\u0644\u062A\u0631 \u0628\u0627\u0644\u0646\u0648\u0639"],keywords:["\u0645\u062E\u0632\u0648\u0646","\u0645\u0646\u062A\u062C\u0627\u062A","\u0645\u0646\u062A\u062C","\u0645\u062A\u062C\u0631","\u0628\u0636\u0627\u0639\u0629","\u0628\u0636\u0627\u0639\u0647","inventory","stock","products","shop"]},{id:"contacts",kind:"data",emoji:"\u{1F4C7}",ar:"\u062F\u0641\u062A\u0631 \u0639\u0645\u0644\u0627\u0621",en:"Contacts",tagline:"\u0623\u0633\u0645\u0627\u0621 \u0648\u0623\u0631\u0642\u0627\u0645 \u0648\u0625\u064A\u0645\u064A\u0644\u0627\u062A \u0648\u0645\u0644\u0627\u062D\u0638\u0627\u062A\u060C \u0628\u0628\u062D\u062B \u0633\u0631\u064A\u0639.",entityAr:"\u0639\u0645\u064A\u0644",entityEn:"Contact",entityPluralEn:"contacts",fields:[d("name","\u0627\u0644\u0627\u0633\u0645","Name"),d("phone","\u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644","Phone"),d("email","\u0627\u0644\u0625\u064A\u0645\u064A\u0644","Email"),d("note","\u0645\u0644\u0627\u062D\u0638\u0629","Note")],features:["\u0625\u0636\u0627\u0641\u0629 \u0639\u0645\u064A\u0644 \u0628\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0631\u0642\u0645 \u0648\u0627\u0644\u0625\u064A\u0645\u064A\u0644","\u0628\u062D\u062B \u0628\u0627\u0644\u0627\u0633\u0645 \u0623\u0648 \u0627\u0644\u0631\u0642\u0645","\u0645\u0644\u0627\u062D\u0638\u0629 \u062D\u0631\u0629 \u0644\u0643\u0644 \u0639\u0645\u064A\u0644","\u062D\u0641\u0638 \u062A\u0644\u0642\u0627\u0626\u064A \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632"],keywords:["\u0639\u0645\u0644\u0627\u0621","\u0639\u0645\u064A\u0644","\u062C\u0647\u0627\u062A \u0627\u062A\u0635\u0627\u0644","\u062F\u0641\u062A\u0631 \u062A\u0644\u064A\u0641\u0648\u0646\u0627\u062A","contacts","contact","crm","\u062A\u0644\u064A\u0641\u0648\u0646\u0627\u062A"]},{id:"calculator",kind:"calc",emoji:"\u{1F9EE}",ar:"\u0622\u0644\u0629 \u062D\u0627\u0633\u0628\u0629",en:"Calculator",tagline:"\u0639\u0645\u0644\u064A\u0627\u062A \u062D\u0633\u0627\u0628\u064A\u0629 \u0628\u0644\u0648\u062D\u0629 \u0623\u0632\u0631\u0627\u0631 \u0648\u0633\u062C\u0644 \u0644\u0644\u0646\u062A\u0627\u0626\u062C.",entityAr:"\u0639\u0645\u0644\u064A\u0629",entityEn:"Entry",entityPluralEn:"entries",fields:[],features:["\u062C\u0645\u0639 \u0648\u0637\u0631\u062D \u0648\u0636\u0631\u0628 \u0648\u0642\u0633\u0645\u0629","\u0646\u0633\u0628\u0629 \u0645\u0626\u0648\u064A\u0629 \u0648\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0625\u0634\u0627\u0631\u0629","\u0633\u062C\u0644 \u0628\u0622\u062E\u0631 \u0627\u0644\u0639\u0645\u0644\u064A\u0627\u062A","\u0634\u063A\u0627\u0644\u0629 \u0628\u0627\u0644\u0644\u0645\u0633 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644"],keywords:["\u062D\u0627\u0633\u0628\u0629","\u062D\u0627\u0633\u0628\u0647","calculator","\u0627\u062D\u0633\u0628","\u0639\u0645\u0644\u064A\u0627\u062A \u062D\u0633\u0627\u0628\u064A\u0629","\u0627\u0644\u0629 \u062D\u0627\u0633\u0628\u0629"]},{id:"converter",kind:"converter",emoji:"\u{1F4D0}",ar:"\u0645\u062D\u0648\u0644 \u0648\u062D\u062F\u0627\u062A",en:"Converter",tagline:"\u062A\u062D\u0648\u064A\u0644 \u0628\u064A\u0646 \u0627\u0644\u0648\u062D\u062F\u0627\u062A: \u0637\u0648\u0644\u060C \u0648\u0632\u0646\u060C \u062D\u0631\u0627\u0631\u0629\u060C \u0648\u0628\u064A\u0627\u0646\u0627\u062A.",entityAr:"\u062A\u062D\u0648\u064A\u0644",entityEn:"Conversion",entityPluralEn:"conversions",fields:[],features:["\u0637\u0648\u0644 \u0648\u0648\u0632\u0646 \u0648\u062D\u0631\u0627\u0631\u0629 \u0648\u0628\u064A\u0627\u0646\u0627\u062A","\u0646\u062A\u064A\u062C\u0629 \u0641\u0648\u0631\u064A\u0629 \u0648\u0627\u0646\u062A \u0628\u062A\u0643\u062A\u0628","\u0623\u0631\u0642\u0627\u0645 \u0628\u0627\u0644\u0645\u0635\u0631\u064A \u0645\u0639 \u0641\u0648\u0627\u0635\u0644","\u0634\u063A\u0627\u0644 \u0623\u0648\u0641\u0644\u0627\u064A\u0646 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D"],keywords:["\u0645\u062D\u0648\u0644","\u062A\u062D\u0648\u064A\u0644","\u0648\u062D\u062F\u0627\u062A","converter","\u0643\u064A\u0644\u0648","\u0645\u062A\u0631","\u0628\u0627\u0648\u0646\u062F","\u062D\u0631\u0627\u0631\u0629","\u0645\u0626\u0648\u064A\u0629"]},{id:"timer",kind:"timer",emoji:"\u23F1\uFE0F",ar:"\u0645\u0624\u0642\u062A \u0628\u0648\u0645\u0648\u062F\u0648\u0631\u0648",en:"Focus timer",tagline:"\u0662\u0665 \u062F\u0642\u064A\u0642\u0629 \u0634\u063A\u0644 \u0648\u0665 \u0631\u0627\u062D\u0629\u060C \u0628\u0639\u062F\u0627\u062F \u0648\u062F\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629.",entityAr:"\u062C\u0644\u0633\u0629",entityEn:"Session",entityPluralEn:"sessions",fields:[],features:["\u062F\u0648\u0631\u0629 \u0634\u063A\u0644 \u0648\u0631\u0627\u062D\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0639\u062F\u064A\u0644","\u0639\u062F\u0627\u062F \u062A\u0646\u0627\u0632\u0644\u064A \u0628\u062D\u0644\u0642\u0649 \u062A\u0642\u062F\u0645","\u0639\u062F\u0651\u0627\u062F \u0644\u0644\u062C\u0644\u0633\u0627\u062A \u0627\u0644\u0644\u064A \u062E\u0644\u0635\u062A\u0647\u0627","\u062A\u0646\u0628\u064A\u0647 \u0635\u0648\u062A\u064A \u0628\u0633\u064A\u0637 \u0641\u064A \u0627\u0644\u0622\u062E\u0631"],keywords:["\u0645\u0624\u0642\u062A","\u0645\u0648\u0642\u062A","\u0628\u0648\u0645\u0648\u062F\u0648\u0631\u0648","pomodoro","timer","\u0639\u062F \u062A\u0646\u0627\u0632\u0644\u064A","\u0633\u0627\u0639\u0629","\u0633\u0627\u0639\u0647","\u062A\u0631\u0643\u064A\u0632"]},{id:"quiz",kind:"quiz",emoji:"\u2753",ar:"\u062A\u0637\u0628\u064A\u0642 \u0643\u0648\u064A\u0632",en:"Quiz",tagline:"\u0623\u0633\u0626\u0644\u0629 \u0628\u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A\u060C \u0646\u062A\u064A\u062C\u0629 \u0641\u064A \u0627\u0644\u0622\u062E\u0631\u060C \u0648\u0625\u0639\u0627\u062F\u0629.",entityAr:"\u0633\u0624\u0627\u0644",entityEn:"Question",entityPluralEn:"questions",fields:[],features:["\u0623\u0633\u0626\u0644\u0629 \u0628\u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0646 \u0645\u062A\u0639\u062F\u062F","\u062A\u0635\u062D\u064A\u062D \u0641\u0648\u0631\u064A \u0645\u0639 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D","\u0646\u062A\u064A\u062C\u0629 \u0641\u064A \u0627\u0644\u0622\u062E\u0631 \u0648\u0646\u0633\u0628\u0629 \u0646\u062C\u0627\u062D","\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0643\u0648\u064A\u0632 \u0628\u062A\u0631\u062A\u064A\u0628 \u062C\u062F\u064A\u062F"],keywords:["\u0643\u0648\u064A\u0632","\u0627\u0645\u062A\u062D\u0627\u0646","\u0627\u062E\u062A\u0628\u0627\u0631","\u0627\u0633\u0626\u0644\u0629","\u0623\u0633\u0626\u0644\u0629","quiz","flashcards","\u0645\u0631\u0627\u062C\u0639\u0629","\u0643\u0648\u064A\u0632\u0627\u062A"]},{id:"snake",kind:"game",emoji:"\u{1F40D}",ar:"\u0644\u0639\u0628\u0629 \u062B\u0639\u0628\u0627\u0646",en:"Snake",tagline:"\u0644\u0639\u0628\u0629 \u0627\u0644\u062B\u0639\u0628\u0627\u0646 \u0627\u0644\u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629 \u0628\u0644\u0648\u062D\u0629 \u0645\u0641\u0627\u062A\u064A\u062D \u0648\u0623\u0632\u0631\u0627\u0631.",entityAr:"\u062F\u0648\u0631\u0629",entityEn:"Round",entityPluralEn:"rounds",fields:[],features:["\u062B\u0639\u0628\u0627\u0646 \u0628\u064A\u062A\u062D\u0631\u0643 \u0628\u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u0643\u064A\u0628\u0648\u0631\u062F \u0623\u0648 \u0627\u0644\u0644\u0645\u0633","\u0623\u0643\u0644 \u0628\u064A\u0632\u0648\u0651\u062F \u0627\u0644\u0637\u0648\u0644 \u0648\u0627\u0644\u0646\u0642\u0637","\u0623\u0639\u0644\u0649 \u0646\u062A\u064A\u062C\u0629 \u0645\u062D\u0641\u0648\u0638\u0629","\u0633\u0631\u0639\u0629 \u0628\u062A\u0632\u064A\u062F \u0645\u0639 \u0627\u0644\u0646\u0642\u0637"],keywords:["\u0644\u0639\u0628\u0629","\u0644\u0639\u0628\u0647","\u062B\u0639\u0628\u0627\u0646","snake","game","\u0627\u0644\u0639\u0627\u0628","\u0623\u0644\u0639\u0627\u0628"]},{id:"landing",kind:"landing",emoji:"\u{1FAA7}",ar:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629",en:"Landing page",tagline:"\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641 \u0628\u0645\u0634\u0631\u0648\u0639\u0643 \u0641\u064A\u0647\u0627 \u0647\u064A\u062F\u0631 \u0648\u0645\u0645\u064A\u0632\u0627\u062A \u0648\u062A\u0648\u0627\u0635\u0644.",entityAr:"\u0642\u0633\u0645",entityEn:"Section",entityPluralEn:"sections",fields:[],features:["\u0647\u064A\u062F\u0631 \u0628\u0639\u0646\u0648\u0627\u0646 \u0648\u0648\u0635\u0641 \u0648\u0632\u0631\u0627\u0631","\u0623\u0642\u0633\u0627\u0645 \u0644\u0644\u0645\u0645\u064A\u0632\u0627\u062A \u0648\u0627\u0644\u0623\u0631\u0642\u0627\u0645","\u0642\u0633\u0645 \u062A\u0648\u0627\u0635\u0644 \u0628\u0631\u0648\u0627\u0628\u0637","\u0645\u062A\u0648\u0627\u0641\u0642\u0629 \u0645\u0639 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644"],keywords:["\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629","\u0635\u0641\u062D\u0647 \u062A\u0639\u0631\u064A\u0641\u064A\u0647","\u0628\u0648\u0631\u062A\u0641\u0648\u0644\u064A\u0648","portfolio","landing","\u0635\u0641\u062D\u0629 \u0634\u062E\u0635\u064A\u0629","\u0645\u0648\u0642\u0639 \u062A\u0639\u0631\u064A\u0641\u064A","\u0644\u0627\u0646\u062F\u0646\u062C"]},{id:"api",kind:"api",emoji:"\u{1F50C}",ar:"REST API",en:"REST API",tagline:"\u0633\u064A\u0631\u0641\u0631 \u0641\u064A\u0647 \u0625\u0646\u0634\u0627\u0621 \u0648\u0642\u0631\u0627\u0621\u0629 \u0648\u062A\u0639\u062F\u064A\u0644 \u0648\u062D\u0630\u0641\u060C \u0628\u0628\u064A\u0627\u0646\u0627\u062A JSON.",entityAr:"\u0639\u0646\u0635\u0631",entityEn:"Item",entityPluralEn:"items",fields:[d("title","\u0627\u0644\u0627\u0633\u0645","Title"),d("note","\u0645\u0644\u0627\u062D\u0638\u0629","Note")],features:["\u062E\u0645\u0633 \u0646\u0642\u0627\u0637 \u0646\u0647\u0627\u064A\u0629: \u0642\u0627\u0626\u0645\u0629\u060C \u0639\u0646\u0635\u0631\u060C \u0625\u0636\u0627\u0641\u0629\u060C \u062A\u0639\u062F\u064A\u0644\u060C \u062D\u0630\u0641","\u0631\u062F\u0648\u062F JSON \u0648\u0623\u0643\u0648\u0627\u062F \u062D\u0627\u0644\u0629 \u0635\u062D","\u062A\u062E\u0632\u064A\u0646 \u0641\u064A \u0645\u0644\u0641 \u0623\u0648 \u0642\u0627\u0639\u062F\u0629 \u0628\u064A\u0627\u0646\u0627\u062A","\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0645\u062F\u062E\u0644\u0627\u062A"],keywords:["api","\u0628\u0627\u0643 \u0627\u0646\u062F","\u0628\u0627\u0643\u0625\u0646\u062F","\u0633\u064A\u0631\u0641\u0631","rest","endpoint","\u0642\u0627\u0639\u062F\u0629 \u0628\u064A\u0627\u0646\u0627\u062A","\u062E\u062F\u0645\u0629"]},{id:"bot",kind:"bot",emoji:"\u{1F916}",ar:"\u0628\u0648\u062A \u062A\u0644\u064A\u062C\u0631\u0627\u0645",en:"Telegram bot",tagline:"\u0628\u0648\u062A \u0628\u064A\u0631\u062F \u0639\u0644\u0649 \u0627\u0644\u0631\u0633\u0627\u064A\u0644 \u0648\u064A\u062D\u0641\u0638 \u0627\u0644\u0644\u064A \u062A\u0642\u0648\u0644\u0647.",entityAr:"\u0631\u0633\u0627\u0644\u0629",entityEn:"Message",entityPluralEn:"messages",fields:[],features:["\u0623\u0648\u0627\u0645\u0631: /start \u0648 /add \u0648 /list \u0648 /del","\u062D\u0641\u0638 \u0627\u0644\u0639\u0646\u0627\u0635\u0631 \u0641\u064A \u0645\u0644\u0641 JSON","\u0631\u062F\u0648\u062F \u0639\u0631\u0628\u064A\u0629 \u0645\u0631\u062A\u0628\u0629","\u062C\u0627\u0647\u0632 \u0644\u0644\u062A\u0648\u0643\u0646 \u0628\u062A\u0627\u0639\u0643"],keywords:["\u0628\u0648\u062A","bot","\u062A\u0644\u064A\u062C\u0631\u0627\u0645","telegram","\u0648\u0627\u062A\u0633\u0627\u0628 \u0628\u0648\u062A","\u062F\u064A\u0633\u0643\u0648\u0631\u062F","discord"]},{id:"script",kind:"script",emoji:"\u{1F5C2}\uFE0F",ar:"\u0633\u0643\u0631\u0628\u062A \u062A\u0646\u0638\u064A\u0645 \u0645\u0644\u0641\u0627\u062A",en:"File organizer",tagline:"\u0633\u0643\u0631\u0628\u062A \u0628\u064A\u0631\u062A\u0628 \u0641\u0648\u0644\u062F\u0631: \u0635\u0648\u0631\u060C \u0641\u064A\u062F\u064A\u0648\u060C \u0645\u0633\u062A\u0646\u062F\u0627\u062A\u060C \u0648\u0643\u0644 \u062D\u0627\u062C\u0629 \u0645\u0643\u0627\u0646\u0647\u0627.",entityAr:"\u0645\u0644\u0641",entityEn:"File",entityPluralEn:"files",fields:[],features:["\u062A\u0635\u0646\u064A\u0641 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0628\u0627\u0644\u0646\u0648\u0639 \u0641\u064A \u0641\u0648\u0644\u062F\u0631\u0627\u062A","\u062E\u064A\u0627\u0631 \u062A\u062C\u0631\u0628\u0629 \u0645\u0646 \u063A\u064A\u0631 \u0646\u0642\u0644 (dry run)","\u062A\u0642\u0631\u064A\u0631 \u0628\u0643\u0644 \u0627\u0644\u0644\u064A \u0627\u062A\u0646\u0642\u0644","\u0628\u064A\u062A\u062E\u0637\u0649 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0645\u062E\u0641\u064A\u0629"],keywords:["\u0633\u0643\u0631\u0628\u062A","script","\u062A\u0646\u0638\u064A\u0645 \u0645\u0644\u0641\u0627\u062A","\u0623\u0648\u062A\u0648\u0645\u064A\u0634\u0646","\u0627\u0648\u062A\u0648\u0645\u064A\u0634\u0646","automation","\u062A\u062D\u0645\u064A\u0644","scraper","\u0633\u062D\u0628 \u0628\u064A\u0627\u0646\u0627\u062A"]}],y={data:["html","react","python"],calc:["html"],converter:["html"],timer:["html"],quiz:["html"],game:["html"],landing:["html","react"],api:["python","node","go"],bot:["python","node"],script:["python","node","bash"]};function g(e){return e.replace(/[\u064B-\u0652\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"\u0627").replace(/ى/g,"\u064A").replace(/ة/g,"\u0647").replace(/[ؤ]/g,"\u0648").replace(/[ئ]/g,"\u064A").toLowerCase()}var V=[{id:"html",words:["html","\u0627\u062A\u0634 \u062A\u064A \u0627\u0645 \u0627\u0644","\u062C\u0627\u0641\u0627 \u0633\u0643\u0631\u064A\u0628\u062A","javascript","js","\u0648\u064A\u0628","\u0645\u0648\u0642\u0639"]},{id:"react",words:["react","\u0631\u064A\u0627\u0643\u062A"]},{id:"python",words:["python","\u0628\u0627\u064A\u062B\u0648\u0646","\u0628\u0627\u064A\u062B\u0648\u0646","flask","\u0641\u0644\u0627\u0633\u0643"]},{id:"node",words:["node","\u0646\u0648\u062F","express","\u0627\u0643\u0633\u0628\u0631\u064A\u0633"]},{id:"go",words:["golang","go","\u062C\u0648","\u0644\u063A\u0629 \u062C\u0648"]},{id:"bash",words:["bash","\u0628\u0627\u0634","shell","\u0634\u0644"]}];function b(e){let t=g(e||""),r=null;for(let o of u){let a=0;for(let p of o.keywords){let c=g(p);t.includes(c)&&(a+=c.length)}a>0&&(!r||a>r.score)&&(r={bp:o,score:a})}let n;for(let o of V)if(o.words.some(a=>t.includes(g(a)))){n=o.id;break}return{bp:r?r.bp:u[0],lang:n,matched:!!r}}function w(e){return u.find(t=>t.id===e)||u[0]}function k(e){return y[e]||["html"]}var h=`
    :root {
        --bg: #fbf9f7;
        --card: #ffffff;
        --ink: #241f1d;
        --muted: #7d7570;
        --line: #ece6e1;
        --brand: #73a89a;
        --brand-ink: #2f5a50;
        --danger: #cf4a44;
        --radius: 18px;
        --shadow: 0 1px 2px rgba(36, 31, 29, .05), 0 8px 24px rgba(36, 31, 29, .05);
    }
    @media (prefers-color-scheme: dark) {
        :root {
            --bg: #151312;
            --card: #211e1c;
            --ink: #f2eeea;
            --muted: #a49d97;
            --line: #322d2a;
            --brand: #8fc0b2;
            --brand-ink: #cfe6df;
            --danger: #e57a73;
            --shadow: 0 1px 2px rgba(0, 0, 0, .3), 0 10px 30px rgba(0, 0, 0, .25);
        }
    }
    * { box-sizing: border-box; }
    html { -webkit-text-size-adjust: 100%; }
    body {
        margin: 0;
        background: var(--bg);
        color: var(--ink);
        font-family: system-ui, -apple-system, "Segoe UI", Tahoma, "Noto Naskh Arabic", sans-serif;
        font-size: 16px;
        line-height: 1.65;
    }
    .wrap { width: 100%; max-width: 720px; margin: 0 auto; padding: 24px 16px 56px; }
    header.top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 20px; }
    h1 { font-size: 26px; line-height: 1.25; margin: 0 0 4px; letter-spacing: -.01em; }
    .sub { color: var(--muted); font-size: 14px; margin: 0; }
    .card { background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 16px; box-shadow: var(--shadow); }
    .card + .card { margin-top: 16px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    @media (max-width: 520px) { .grid { grid-template-columns: 1fr; } }
    .field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--muted); }
    .field > span { font-weight: 600; color: var(--ink); }
    input, select, button, textarea { font: inherit; color: inherit; }
    input[type="text"], input[type="number"], input[type="date"], select {
        width: 100%; min-height: 46px; padding: 10px 12px; background: var(--bg);
        border: 1px solid var(--line); border-radius: 12px; outline: none;
    }
    input:focus, select:focus { border-color: var(--brand); box-shadow: 0 0 0 3px rgba(115, 168, 154, .18); }
    .btn {
        min-height: 46px; padding: 0 18px; border-radius: 12px; border: 1px solid var(--line);
        background: var(--card); cursor: pointer; font-weight: 600;
    }
    .btn:hover { border-color: var(--brand); }
    .btn.primary { background: var(--brand); border-color: var(--brand); color: #10201c; }
    .btn.ghost { background: transparent; border-color: transparent; color: var(--muted); }
    .btn.danger { color: var(--danger); }
    .toolbar { display: flex; gap: 10px; margin: 16px 0 8px; flex-wrap: wrap; }
    .toolbar > * { flex: 1 1 160px; }
    ul.list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
    li.item {
        display: flex; align-items: flex-start; gap: 12px; padding: 14px;
        background: var(--card); border: 1px solid var(--line); border-radius: 14px;
    }
    li.item.is-done { opacity: .55; }
    li.item.is-done .item-title { text-decoration: line-through; }
    .item-main { flex: 1; min-width: 0; }
    .item-title { font-weight: 600; overflow-wrap: anywhere; }
    .item-meta { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
    .chip { font-size: 12px; color: var(--muted); background: var(--bg); border: 1px solid var(--line); border-radius: 999px; padding: 2px 10px; }
    .chip.warn { color: var(--danger); border-color: var(--danger); }
    .icon-btn { width: 40px; height: 40px; min-height: 0; padding: 0; display: grid; place-items: center; border-radius: 10px; }
    .empty { color: var(--muted); text-align: center; padding: 28px 8px; font-size: 14px; }
    .row-between { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .hint { color: var(--muted); font-size: 13px; margin: 12px 0 0; }
    .big { font-variant-numeric: tabular-nums; }
    footer.foot { color: var(--muted); font-size: 12px; text-align: center; margin-top: 28px; }
`,l=e=>`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${e}</title>
    <style>${h}    </style>
</head>
<body>
<div class="wrap">
`;function X(e){let t="f-"+e.key;if(e.type==="select"){let r=(e.options||[]).map(n=>`<option>${n}</option>`).join("");return`<label class="field"><span>${e.ar}</span><select id="${t}">${r}</select></label>`}return e.type==="number"?`<label class="field"><span>${e.ar}</span><input id="${t}" type="number" step="any" inputmode="decimal" placeholder="0"></label>`:e.type==="date"?`<label class="field"><span>${e.ar}</span><input id="${t}" type="date"></label>`:`<label class="field"><span>${e.ar}</span><input id="${t}" type="text" placeholder="${e.hint||""}"></label>`}function Z(e){let t=[];return e.fields.forEach((r,n)=>{if(r.type!=="bool"&&n!==0)if(r.type==="date")t.push(`        if (it.${r.key}) box.appendChild(chip(dateAr(it.${r.key})));`);else if(r.type==="number"&&r.key==="qty")t.push("        if (Number(it.qty) <= 0) box.appendChild(chip('\u062E\u0644\u0635 \u0645\u0646 \u0627\u0644\u0645\u062E\u0632\u0648\u0646', true));"),t.push("        else box.appendChild(chip('\u0627\u0644\u0643\u0645\u064A\u0629: ' + money(it.qty)));");else if(r.type==="number"){let o=e.id==="expenses"||e.id==="products"?" + ' \u062C\u0646\u064A\u0647'":"";t.push(`        if (it.${r.key} !== '' && it.${r.key} !== undefined) box.appendChild(chip(money(it.${r.key})${o}));`)}else t.push(`        if (it.${r.key}) box.appendChild(chip(it.${r.key}));`)}),t.join(`
`)}function ee(e){return e.id==="expenses"?{html:`        <div class="card" style="padding:10px 16px;text-align:center">
            <div class="sub">\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0635\u0627\u0631\u064A\u0641</div>
            <div class="big" id="sum" style="font-size:22px;font-weight:600">0 \u062C\u0646\u064A\u0647</div>
        </div>`,js:"        sum.textContent = money(items.reduce(function (a, i) { return a + (Number(i.amount) || 0); }, 0)) + ' \u062C\u0646\u064A\u0647';"}:e.id==="products"?{html:`        <div class="card" style="padding:10px 16px;text-align:center">
            <div class="sub">\u0642\u064A\u0645\u0629 \u0627\u0644\u0645\u062E\u0632\u0648\u0646</div>
            <div class="big" id="sum" style="font-size:22px;font-weight:600">0 \u062C\u0646\u064A\u0647</div>
        </div>`,js:"        sum.textContent = money(items.reduce(function (a, i) { return a + (Number(i.price) || 0) * (Number(i.qty) || 0); }, 0)) + ' \u062C\u0646\u064A\u0647';"}:{html:"",js:""}}function E(e){let t=e.fields.some(s=>s.type==="bool"),r=e.fields.filter(s=>s.type!=="bool").map(X).join(`
            `),n=ee(e),o=t?`        count.textContent = items.filter(function (i) { return !i.done; }).length + ' \u0645\u062A\u0628\u0642\u064A \u0645\u0646 ' + items.length + ' ${e.entityAr}';`:`        count.textContent = items.length + ' ${e.entityAr}';`,a=`\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 ${e.entityAr}. \u0623\u0636\u0641 \u0623\u0648\u0644 \u0648\u0627\u062D\u062F\u0629 \u0645\u0646 \u0627\u0644\u0641\u0648\u0631\u0645 \u0641\u0648\u0642.`,p=s=>s.type==="bool"?"false":`document.getElementById('f-${s.key}').value.trim()`,c=e.fields.map(s=>`            ${s.key}: ${p(s)},`).join(`
`);return`${l(e.ar)}    <header class="top">
        <div>
            <h1>${e.ar}</h1>
            <p class="sub" id="count">0 ${e.entityAr}</p>
        </div>
${n.html}
    </header>

    <form class="card" id="add" autocomplete="off">
        <div class="grid">
            ${r}
        </div>
        <div style="margin-top:14px;display:flex;gap:10px">
            <button class="btn primary" type="submit">\u0625\u0636\u0627\u0641\u0629</button>
            <button class="btn ghost" type="reset">\u0645\u0633\u062D</button>
        </div>
    </form>

    <div class="toolbar">
        <input id="search" type="text" placeholder="\u0627\u0628\u062D\u062B \u0641\u064A ${e.entityAr}...">
${t?`        <select id="filter">
            <option value="all">\u0627\u0644\u0643\u0644</option>
            <option value="open">\u0627\u0644\u0645\u062A\u0628\u0642\u064A</option>
            <option value="done">\u0627\u0644\u0644\u064A \u062E\u0644\u0635</option>
        </select>`:""}
    </div>

    <ul class="list" id="list"></ul>
    <p class="empty" id="empty">${a}</p>

    <footer class="foot">\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0645\u062D\u0641\u0648\u0638\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u0645\u0641\u064A\u0634 \u0633\u064A\u0631\u0641\u0631 \u0648\u0645\u0641\u064A\u0634 \u062D\u0633\u0627\u0628.</footer>
</div>

<script>
    // \u062A\u062E\u0632\u064A\u0646 \u0645\u062D\u0644\u064A \u0628\u0633\u064A\u0637: \u0643\u0644 ${e.entityAr} \u0628\u062A\u062A\u062D\u0641\u0638 \u0641\u064A localStorage.
    var KEY = 'studio-${e.id}-v1';
    var items = load();
    var list = document.getElementById('list');
    var empty = document.getElementById('empty');
    var count = document.getElementById('count');
    var search = document.getElementById('search');
    var filter = document.getElementById('filter');
    var sum = document.getElementById('sum');

    function load() {
        try {
            var raw = localStorage.getItem(KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    function save() {
        try {
            localStorage.setItem(KEY, JSON.stringify(items));
        } catch (e) {
            console.warn('\u0645\u0642\u062F\u0631\u0646\u0627\u0634 \u0646\u062D\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632', e);
        }
    }

    function money(value) {
        var n = Number(value) || 0;
        return new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 2 }).format(n);
    }

    function dateAr(value) {
        if (!value) return '';
        try {
            return new Date(value).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' });
        } catch (e) {
            return value;
        }
    }

    function chip(text, warn) {
        var span = document.createElement('span');
        span.className = 'chip' + (warn ? ' warn' : '');
        span.textContent = text;
        return span;
    }

    function matches(item) {
        var q = (search.value || '').trim();
        var okQuery = !q || Object.keys(item).some(function (k) {
            return String(item[k] || '').indexOf(q) > -1;
        });
        var okFilter = true;
        if (filter && filter.value === 'open') okFilter = !item.done;
        if (filter && filter.value === 'done') okFilter = !!item.done;
        return okQuery && okFilter;
    }

    function row(item) {
        var li = document.createElement('li');
        li.className = 'item' + (item.done ? ' is-done' : '');

        var main = document.createElement('div');
        main.className = 'item-main';

        var title = document.createElement('div');
        title.className = 'item-title';
        title.textContent = item.title || item.name || '(\u0628\u062F\u0648\u0646 \u0627\u0633\u0645)';
        main.appendChild(title);

        var box = document.createElement('div');
        box.className = 'item-meta';
${Z(e)}
        if (box.childNodes.length) main.appendChild(box);
        li.appendChild(main);

${t?`        var toggle = document.createElement('button');
        toggle.className = 'btn icon-btn' + (item.done ? ' ghost' : '');
        toggle.type = 'button';
        toggle.title = item.done ? '\u0631\u062C\u0651\u0639\u0647\u0627' : '\u0639\u0644\u0651\u0645\u0647\u0627 \u062E\u0644\u0635\u062A';
        toggle.textContent = item.done ? '\u21A9\uFE0F' : '\u2705';
        toggle.addEventListener('click', function () {
            item.done = !item.done;
            save();
            render();
        });
        li.appendChild(toggle);
`:""}
        var del = document.createElement('button');
        del.className = 'btn icon-btn danger';
        del.type = 'button';
        del.title = '\u062D\u0630\u0641';
        del.textContent = '\u{1F5D1}\uFE0F';
        del.addEventListener('click', function () {
            if (!confirm('\u062A\u062D\u0630\u0641 "${e.entityAr}" \u062F\u064A\u061F')) return;
            items = items.filter(function (i) { return i.id !== item.id; });
            save();
            render();
        });
        li.appendChild(del);

        return li;
    }

    function render() {
        list.textContent = '';
        var shown = items.filter(matches);
        shown.forEach(function (item) {
            list.appendChild(row(item));
        });
        empty.hidden = shown.length > 0;
${o}
${n.js}
    }

    document.getElementById('add').addEventListener('submit', function (event) {
        event.preventDefault();
        var item = {
            id: String(Date.now()),
${c}
        };
        items.unshift(item);
        save();
        render();
        event.target.reset();
    });

    search.addEventListener('input', render);
    if (filter) filter.addEventListener('change', render);

    render();
<\/script>
</body>
</html>
`}function I(){return`${l("\u0622\u0644\u0629 \u062D\u0627\u0633\u0628\u0629")}    <header class="top">
        <div>
            <h1>\u0622\u0644\u0629 \u062D\u0627\u0633\u0628\u0629</h1>
            <p class="sub">\u062C\u0645\u0639\u060C \u0637\u0631\u062D\u060C \u0636\u0631\u0628\u060C \u0642\u0633\u0645\u0629\u060C \u0648\u0646\u0633\u0628\u0629 \u0645\u0626\u0648\u064A\u0629</p>
        </div>
    </header>

    <section class="card">
        <div class="sub" id="expr" style="min-height:20px;text-align:left;direction:ltr">&nbsp;</div>
        <div class="big" id="display" style="font-size:38px;font-weight:600;text-align:left;direction:ltr;overflow-wrap:anywhere">0</div>
    </section>

    <section class="card" style="padding:12px">
        <div class="keys" id="keys">
            <button class="key fn" data-act="clear">C</button>
            <button class="key fn" data-act="back">\u232B</button>
            <button class="key fn" data-act="percent">%</button>
            <button class="key op" data-op="/">\xF7</button>

            <button class="key" data-digit="7">7</button>
            <button class="key" data-digit="8">8</button>
            <button class="key" data-digit="9">9</button>
            <button class="key op" data-op="*">\xD7</button>

            <button class="key" data-digit="4">4</button>
            <button class="key" data-digit="5">5</button>
            <button class="key" data-digit="6">6</button>
            <button class="key op" data-op="-">\u2212</button>

            <button class="key" data-digit="1">1</button>
            <button class="key" data-digit="2">2</button>
            <button class="key" data-digit="3">3</button>
            <button class="key op" data-op="+">+</button>

            <button class="key fn" data-act="sign">\xB1</button>
            <button class="key" data-digit="0">0</button>
            <button class="key" data-digit=".">.</button>
            <button class="key eq" data-act="equals">=</button>
        </div>
    </section>

    <section class="card">
        <div class="row-between">
            <strong style="font-size:14px">\u0627\u0644\u0633\u062C\u0644</strong>
            <button class="btn ghost" id="clear-history" type="button" style="min-height:32px">\u0645\u0633\u062D</button>
        </div>
        <ul class="list" id="history" style="margin-top:10px"></ul>
        <p class="empty" id="history-empty">\u0645\u0641\u064A\u0634 \u0639\u0645\u0644\u064A\u0627\u062A \u0644\u0633\u0647.</p>
    </section>

    <style>
        .keys { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .key {
            min-height: 60px; font-size: 22px; border-radius: 14px; border: 1px solid var(--line);
            background: var(--bg); cursor: pointer; font-variant-numeric: tabular-nums;
        }
        .key:active { transform: scale(.97); }
        .key.op { background: rgba(115, 168, 154, .16); border-color: transparent; color: var(--brand-ink); font-weight: 700; }
        .key.fn { color: var(--muted); }
        .key.eq { background: var(--brand); color: #10201c; border-color: var(--brand); font-weight: 700; }
        .hist-item { padding: 8px 0; border-bottom: 1px solid var(--line); font-variant-numeric: tabular-nums; direction: ltr; text-align: left; }
        .hist-item:last-child { border-bottom: 0; }
    </style>

    <footer class="foot">\u0643\u0644 \u0627\u0644\u062D\u0633\u0627\u0628 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u0645\u0641\u064A\u0634 \u0628\u064A\u0627\u0646\u0627\u062A \u0628\u062A\u0637\u0644\u0639 \u0645\u0646\u0647.</footer>
</div>

<script>
    (function () {
    var current = '0';
    var previous = null;
    var op = null;
    var fresh = true;
    var historyItems = [];

    var display = document.getElementById('display');
    var expr = document.getElementById('expr');
    var historyItemsList = document.getElementById('history');
    var historyItemsEmpty = document.getElementById('history-empty');

    var SYMBOL = { '+': '+', '-': '\u2212', '*': '\xD7', '/': '\xF7' };

    function show() {
        display.textContent = current;
        expr.innerHTML = '&nbsp;';
        if (previous !== null && op) expr.textContent = previous + ' ' + SYMBOL[op];
    }

    function compute(a, b, operator) {
        var x = parseFloat(a);
        var y = parseFloat(b);
        if (operator === '+') return x + y;
        if (operator === '-') return x - y;
        if (operator === '*') return x * y;
        if (operator === '/') return y === 0 ? NaN : x / y;
        return y;
    }

    function round(value) {
        if (!isFinite(value)) return '\u062E\u0637\u0623';
        return String(Math.round(value * 1e10) / 1e10);
    }

    function pushHistory(text) {
        historyItems.unshift(text);
        historyItems = historyItems.slice(0, 8);
        renderHistoryItems();
    }

    function renderHistoryItems() {
        historyItemsList.textContent = '';
        historyItemsEmpty.hidden = historyItems.length > 0;
        historyItems.forEach(function (text) {
            var li = document.createElement('li');
            li.className = 'hist-item';
            li.textContent = text;
            historyItemsList.appendChild(li);
        });
    }

    function digit(d) {
        if (fresh) {
            current = d === '.' ? '0.' : d;
            fresh = false;
        } else if (d === '.') {
            if (current.indexOf('.') === -1) current += '.';
        } else if (current === '0') {
            current = d;
        } else {
            current += d;
        }
        show();
    }

    function setOp(operator) {
        if (op && !fresh) {
            var value = compute(previous, current, op);
            previous = round(value);
            current = previous;
        } else {
            previous = current;
        }
        op = operator;
        fresh = true;
        show();
    }

    function equals() {
        if (previous === null || !op) return;
        var result = compute(previous, current, op);
        pushHistory(previous + ' ' + SYMBOL[op] + ' ' + current + ' = ' + round(result));
        current = round(result);
        previous = null;
        op = null;
        fresh = true;
        show();
    }

    document.getElementById('keys').addEventListener('click', function (event) {
        var button = event.target.closest('button');
        if (!button) return;
        if (button.dataset.digit) return digit(button.dataset.digit);
        if (button.dataset.op) return setOp(button.dataset.op);
        var action = button.dataset.act;
        if (action === 'clear') { current = '0'; previous = null; op = null; fresh = true; show(); }
        if (action === 'back') { current = current.length > 1 ? current.slice(0, -1) : '0'; show(); }
        if (action === 'percent') { current = round(parseFloat(current) / 100); fresh = true; show(); }
        if (action === 'sign') { current = current.charAt(0) === '-' ? current.slice(1) : '-' + current; show(); }
        if (action === 'equals') equals();
    });

    document.addEventListener('keydown', function (event) {
        var key = event.key;
        if (/^[0-9.]$/.test(key)) digit(key);
        else if (['+', '-', '*', '/'].indexOf(key) > -1) setOp(key);
        else if (key === 'Enter' || key === '=') equals();
        else if (key === 'Backspace') { current = current.length > 1 ? current.slice(0, -1) : '0'; show(); }
        else if (key === 'Escape') { current = '0'; previous = null; op = null; fresh = true; show(); }
    });

    document.getElementById('clear-history').addEventListener('click', function () {
        historyItems = [];
        renderHistoryItems();
    });

    show();
    renderHistoryItems();
    })();
<\/script>
</body>
</html>
`}function S(){return`${l("\u0645\u062D\u0648\u0644 \u0648\u062D\u062F\u0627\u062A")}    <header class="top">
        <div>
            <h1>\u0645\u062D\u0648\u0644 \u0648\u062D\u062F\u0627\u062A</h1>
            <p class="sub">\u0627\u0643\u062A\u0628 \u0627\u0644\u0631\u0642\u0645\u060C \u0648\u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0628\u062A\u062A\u063A\u064A\u0631 \u0648\u0627\u0646\u062A \u0628\u062A\u0643\u062A\u0628</p>
        </div>
    </header>

    <section class="card">
        <div class="tabs" id="tabs"></div>
        <div class="grid" style="margin-top:14px">
            <label class="field"><span>\u0645\u0646</span><select id="from"></select></label>
            <label class="field"><span>\u0625\u0644\u0649</span><select id="to"></select></label>
        </div>
        <label class="field" style="margin-top:12px"><span>\u0627\u0644\u0642\u064A\u0645\u0629</span>
            <input id="value" type="number" step="any" inputmode="decimal" value="1">
        </label>
        <div class="card" style="margin-top:14px;background:var(--bg);text-align:center;box-shadow:none">
            <div class="sub" id="formula">1 \u0645\u062A\u0631 = 100 \u0633\u0646\u062A\u064A\u0645\u062A\u0631</div>
            <div class="big" id="result" style="font-size:30px;font-weight:600;margin-top:4px">100</div>
        </div>
        <button class="btn" id="swap" type="button" style="margin-top:12px;width:100%">\u{1F504} \u0627\u0639\u0643\u0633 \u0627\u0644\u0648\u062D\u062F\u062A\u064A\u0646</button>
    </section>

    <footer class="foot">\u0627\u0644\u062A\u062D\u0648\u064A\u0644\u0627\u062A \u0628\u0627\u0644\u0645\u0642\u0627\u064A\u064A\u0633 \u0627\u0644\u0639\u0627\u0644\u0645\u064A\u0629. \u0627\u0644\u062D\u0631\u0627\u0631\u0629 \u0628\u062A\u062A\u062D\u0633\u0628 \u0628\u0627\u0644\u0645\u0639\u0627\u062F\u0644\u0627\u062A \u0645\u0634 \u0628\u0645\u0639\u0627\u0645\u0644 \u0648\u0627\u062D\u062F.</footer>

    <style>
        .tabs { display: flex; gap: 8px; flex-wrap: wrap; }
        .tab { min-height: 40px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--line); background: var(--bg); cursor: pointer; }
        .tab[aria-pressed="true"] { background: var(--brand); border-color: var(--brand); color: #10201c; font-weight: 600; }
    </style>
</div>

<script>
    var DATA = {
        '\u0637\u0648\u0644': { units: { '\u0645\u062A\u0631': 1, '\u0643\u064A\u0644\u0648\u0645\u062A\u0631': 1000, '\u0633\u0646\u062A\u064A\u0645\u062A\u0631': 0.01, '\u0645\u0644\u0644\u064A\u0645\u062A\u0631': 0.001, '\u0645\u064A\u0644': 1609.344, '\u0642\u062F\u0645': 0.3048, '\u0628\u0648\u0635\u0629': 0.0254 } },
        '\u0648\u0632\u0646': { units: { '\u0643\u064A\u0644\u0648\u062C\u0631\u0627\u0645': 1, '\u062C\u0631\u0627\u0645': 0.001, '\u0637\u0646': 1000, '\u0628\u0627\u0648\u0646\u062F': 0.45359237, '\u0623\u0648\u0646\u0635\u0629': 0.028349523 } },
        '\u062D\u0631\u0627\u0631\u0629': { temp: true, units: { '\u0645\u0626\u0648\u064A\u0629': 1, '\u0641\u0647\u0631\u0646\u0647\u0627\u064A\u062A': 1, '\u0643\u0644\u0641\u0646': 1 } },
        '\u0628\u064A\u0627\u0646\u0627\u062A': { units: { '\u0628\u0627\u064A\u062A': 1, '\u0643\u064A\u0644\u0648\u0628\u0627\u064A\u062A': 1024, '\u0645\u064A\u062C\u0627\u0628\u0627\u064A\u062A': 1048576, '\u062C\u064A\u062C\u0627\u0628\u0627\u064A\u062A': 1073741824 } }
    };

    var category = '\u0637\u0648\u0644';
    var tabs = document.getElementById('tabs');
    var fromSelect = document.getElementById('from');
    var toSelect = document.getElementById('to');
    var input = document.getElementById('value');
    var result = document.getElementById('result');
    var formula = document.getElementById('formula');

    function money(value) {
        var rounded = Math.round(value * 1e6) / 1e6;
        return new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 6 }).format(rounded);
    }

    function fill(select, names, selected) {
        select.textContent = '';
        names.forEach(function (name) {
            var option = document.createElement('option');
            option.value = name;
            option.textContent = name;
            if (name === selected) option.selected = true;
            select.appendChild(option);
        });
    }

    function convertTemp(value, from, to) {
        var celsius = from === '\u0645\u0626\u0648\u064A\u0629' ? value : from === '\u0641\u0647\u0631\u0646\u0647\u0627\u064A\u062A' ? (value - 32) * 5 / 9 : value - 273.15;
        if (to === '\u0645\u0626\u0648\u064A\u0629') return celsius;
        if (to === '\u0641\u0647\u0631\u0646\u0647\u0627\u064A\u062A') return celsius * 9 / 5 + 32;
        return celsius + 273.15;
    }

    function convert(value, from, to) {
        if (DATA[category].temp) return convertTemp(value, from, to);
        var base = value * DATA[category].units[from];
        return base / DATA[category].units[to];
    }

    function renderTabs() {
        tabs.textContent = '';
        Object.keys(DATA).forEach(function (name) {
            var button = document.createElement('button');
            button.type = 'button';
            button.className = 'tab';
            button.textContent = name;
            button.setAttribute('aria-pressed', String(name === category));
            button.addEventListener('click', function () {
                category = name;
                var names = Object.keys(DATA[category].units);
                fill(fromSelect, names, names[0]);
                fill(toSelect, names, names[1] || names[0]);
                renderTabs();
                update();
            });
            tabs.appendChild(button);
        });
    }

    function update() {
        var value = parseFloat(input.value);
        if (isNaN(value)) {
            result.textContent = '\u2014';
            return;
        }
        var converted = convert(value, fromSelect.value, toSelect.value);
        result.textContent = money(converted);
        formula.textContent = money(value) + ' ' + fromSelect.value + ' = ' + money(converted) + ' ' + toSelect.value;
    }

    document.getElementById('swap').addEventListener('click', function () {
        var temp = fromSelect.value;
        fromSelect.value = toSelect.value;
        toSelect.value = temp;
        update();
    });

    [fromSelect, toSelect].forEach(function (select) { select.addEventListener('change', update); });
    input.addEventListener('input', update);

    var names = Object.keys(DATA[category].units);
    fill(fromSelect, names, names[0]);
    fill(toSelect, names, names[2] || names[1]);
    renderTabs();
    update();
<\/script>
</body>
</html>
`}function _(){return`${l("\u0645\u0624\u0642\u062A \u0628\u0648\u0645\u0648\u062F\u0648\u0631\u0648")}    <header class="top">
        <div>
            <h1>\u0645\u0624\u0642\u062A \u0628\u0648\u0645\u0648\u062F\u0648\u0631\u0648</h1>
            <p class="sub">\u0634\u063A\u0644 \u0645\u0631\u0643\u0651\u0632\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0627\u062D\u0629 \u0642\u0635\u064A\u0631\u0629</p>
        </div>
        <div class="card" style="padding:8px 14px;text-align:center">
            <div class="sub">\u062C\u0644\u0633\u0627\u062A \u062E\u0644\u0635\u062A</div>
            <div class="big" id="sessions" style="font-size:20px;font-weight:600">0</div>
        </div>
    </header>

    <section class="card" style="text-align:center">
        <div style="position:relative;width:240px;height:240px;margin:0 auto">
            <svg viewBox="0 0 120 120" style="width:100%;height:100%;transform:rotate(-90deg)">
                <circle cx="60" cy="60" r="52" fill="none" stroke="var(--line)" stroke-width="8"></circle>
                <circle id="ring" cx="60" cy="60" r="52" fill="none" stroke="var(--brand)" stroke-width="8"
                        stroke-linecap="round" stroke-dasharray="326.7" stroke-dashoffset="0"></circle>
            </svg>
            <div style="position:absolute;inset:0;display:grid;place-content:center">
                <div class="big" id="clock" style="font-size:44px;font-weight:600;letter-spacing:-.02em">25:00</div>
                <div class="sub" id="phase">\u0648\u0642\u062A \u0627\u0644\u0634\u063A\u0644</div>
            </div>
        </div>

        <div style="display:flex;gap:10px;justify-content:center;margin-top:20px">
            <button class="btn primary" id="start" type="button" style="min-width:120px">\u0627\u0628\u062F\u0623</button>
            <button class="btn" id="reset" type="button">\u062A\u0635\u0641\u064A\u0631</button>
        </div>
    </section>

    <section class="card">
        <div class="grid">
            <label class="field"><span>\u062F\u0642\u0627\u064A\u0642 \u0627\u0644\u0634\u063A\u0644</span><input id="work" type="number" min="1" max="120" value="25"></label>
            <label class="field"><span>\u062F\u0642\u0627\u064A\u0642 \u0627\u0644\u0631\u0627\u062D\u0629</span><input id="rest" type="number" min="1" max="60" value="5"></label>
        </div>
        <p class="hint">\u063A\u064A\u0651\u0631 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0642\u0628\u0644 \u0645\u0627 \u062A\u0628\u062F\u0623. \u0627\u0644\u0635\u0648\u062A \u0628\u064A\u0631\u0646 \u0644\u0645\u0627 \u0627\u0644\u0648\u0642\u062A \u064A\u062E\u0644\u0635.</p>
    </section>

    <footer class="foot">\u0627\u0644\u0639\u062F\u0627\u062F \u0628\u064A\u0642\u0641 \u0644\u0648 \u0642\u0641\u0644\u062A \u0627\u0644\u0635\u0641\u062D\u0629. \u0627\u0644\u062C\u0644\u0633\u0627\u062A \u0628\u062A\u062A\u062D\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632.</footer>
</div>

<script>
    var workInput = document.getElementById('work');
    var restInput = document.getElementById('rest');
    var clock = document.getElementById('clock');
    var phaseLabel = document.getElementById('phase');
    var ring = document.getElementById('ring');
    var startButton = document.getElementById('start');
    var sessionsLabel = document.getElementById('sessions');

    var CIRCUMFERENCE = 326.7;
    var total = 25 * 60;
    var left = total;
    var running = false;
    var isWork = true;
    var ticker = null;
    var sessions = 0;

    try {
        sessions = Number(localStorage.getItem('studio-timer-sessions') || 0) || 0;
    } catch (e) {
        sessions = 0;
    }
    sessionsLabel.textContent = String(sessions);

    function paint() {
        var minutes = Math.floor(left / 60);
        var seconds = left % 60;
        clock.textContent = String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
        phaseLabel.textContent = isWork ? '\u0648\u0642\u062A \u0627\u0644\u0634\u063A\u0644' : '\u0648\u0642\u062A \u0627\u0644\u0631\u0627\u062D\u0629';
        var progress = total > 0 ? left / total : 0;
        ring.setAttribute('stroke-dashoffset', String(CIRCUMFERENCE * (1 - progress)));
    }

    function beep() {
        try {
            var AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            var context = new AudioContextClass();
            var oscillator = context.createOscillator();
            var gain = context.createGain();
            oscillator.connect(gain);
            gain.connect(context.destination);
            oscillator.frequency.value = 660;
            gain.gain.setValueAtTime(0.15, context.currentTime);
            oscillator.start();
            oscillator.stop(context.currentTime + 0.35);
        } catch (e) {
            console.warn('\u0627\u0644\u0635\u0648\u062A \u0645\u0634 \u0645\u062A\u0627\u062D', e);
        }
    }

    function nextPhase() {
        if (isWork) {
            sessions += 1;
            sessionsLabel.textContent = String(sessions);
            try { localStorage.setItem('studio-timer-sessions', String(sessions)); } catch (e) {}
        }
        beep();
        isWork = !isWork;
        total = Math.max(1, Number(isWork ? workInput.value : restInput.value) || 25) * 60;
        left = total;
        paint();
        running = false;
        startButton.textContent = '\u0627\u0628\u062F\u0623';
        clearInterval(ticker);
    }

    function tick() {
        left -= 1;
        if (left <= 0) {
            left = 0;
            paint();
            nextPhase();
            return;
        }
        paint();
    }

    startButton.addEventListener('click', function () {
        if (running) {
            running = false;
            clearInterval(ticker);
            startButton.textContent = '\u0643\u0645\u0651\u0644';
            return;
        }
        running = true;
        startButton.textContent = '\u0648\u0642\u0651\u0641 \u0645\u0624\u0642\u062A\u0627\u064B';
        ticker = setInterval(tick, 1000);
    });

    document.getElementById('reset').addEventListener('click', function () {
        clearInterval(ticker);
        running = false;
        isWork = true;
        startButton.textContent = '\u0627\u0628\u062F\u0623';
        total = Math.max(1, Number(workInput.value) || 25) * 60;
        left = total;
        paint();
    });

    workInput.addEventListener('change', function () {
        if (!running && isWork) {
            total = Math.max(1, Number(workInput.value) || 25) * 60;
            left = total;
            paint();
        }
    });

    paint();
<\/script>
</body>
</html>
`}function N(){return`${l("\u0643\u0648\u064A\u0632")}    <header class="top">
        <div>
            <h1>\u0643\u0648\u064A\u0632 \u0633\u0631\u064A\u0639</h1>
            <p class="sub" id="progress">\u0633\u0624\u0627\u0644 1 \u0645\u0646 5</p>
        </div>
        <div class="card" style="padding:8px 14px;text-align:center">
            <div class="sub">\u0627\u0644\u0646\u0642\u0637</div>
            <div class="big" id="score" style="font-size:20px;font-weight:600">0</div>
        </div>
    </header>

    <section class="card" id="quiz-card">
        <h2 id="question" style="font-size:20px;margin:0 0 16px;line-height:1.4"></h2>
        <div id="options" style="display:flex;flex-direction:column;gap:10px"></div>
        <p id="feedback" class="hint" role="status" style="min-height:22px"></p>
        <button class="btn primary" id="next" type="button" style="width:100%;display:none">\u0627\u0644\u0633\u0624\u0627\u0644 \u0627\u0644\u0644\u064A \u0628\u0639\u062F\u0647</button>
    </section>

    <section class="card" id="result-card" style="display:none;text-align:center">
        <div style="font-size:40px" id="result-emoji">\u{1F389}</div>
        <h2 style="margin:8px 0 4px;font-size:22px" id="result-title">\u062E\u0644\u0635\u062A \u0627\u0644\u0643\u0648\u064A\u0632</h2>
        <p class="sub" id="result-text"></p>
        <button class="btn primary" id="restart" type="button" style="margin-top:14px;width:100%">\u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A</button>
    </section>

    <footer class="foot">\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u062F\u064A \u0645\u062B\u0627\u0644 \u2014 \u063A\u064A\u0651\u0631\u0647\u0627 \u0628\u0623\u0633\u0626\u0644\u062A\u0643 \u0645\u0646 \u0627\u0644\u0645\u0635\u0641\u0648\u0641\u0629 \u0641\u064A \u0627\u0644\u0643\u0648\u062F.</footer>

    <style>
        .option {
            text-align: right; min-height: 52px; padding: 12px 16px; border-radius: 12px;
            border: 1px solid var(--line); background: var(--bg); cursor: pointer;
        }
        .option:hover { border-color: var(--brand); }
        .option.correct { border-color: var(--brand); background: rgba(115, 168, 154, .18); font-weight: 600; }
        .option.wrong { border-color: var(--danger); background: rgba(207, 74, 68, .12); }
        .option:disabled { cursor: default; }
    </style>
</div>

<script>
    // \u0627\u0644\u0623\u0633\u0626\u0644\u0629: \u0639\u062F\u0651\u0644 \u0647\u0646\u0627 \u0623\u0648 \u0632\u0648\u0651\u062F \u0628\u0631\u0627\u062D\u062A\u0643.
    var QUESTIONS = [
        { q: '\u0625\u064A\u0647 \u0646\u0627\u062A\u062C \u0667 \xD7 \u0668\u061F', options: ['54', '56', '64', '48'], correct: 1 },
        { q: '\u0623\u0646\u0647\u064A \u0644\u063A\u0629 \u0628\u062A\u0633\u062A\u062E\u062F\u0645 \u0641\u064A \u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0628\u0634\u0643\u0644 \u0623\u0633\u0627\u0633\u064A\u061F', options: ['Python', 'HTML', 'CSS', 'SQL \u0641\u0642\u0637'], correct: 0 },
        { q: '\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0628\u064A\u0639\u0645\u0644 \u0627\u0644\u0640 Git\u061F', options: ['\u0628\u064A\u0635\u0645\u0645 \u0648\u0627\u062C\u0647\u0627\u062A', '\u0628\u064A\u062A\u062A\u0628\u0639 \u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0627\u0644\u0643\u0648\u062F', '\u0628\u064A\u062F\u064A\u0631 \u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A', '\u0628\u064A\u0634\u063A\u0651\u0644 \u0627\u0644\u0633\u064A\u0631\u0641\u0631'], correct: 1 },
        { q: '\u0643\u0645 \u0628\u0627\u064A\u062A \u0641\u064A \u0627\u0644\u0643\u064A\u0644\u0648\u0628\u0627\u064A\u062A\u061F', options: ['100', '1000', '1024', '512'], correct: 2 },
        { q: '\u0625\u064A\u0647 \u0623\u0633\u0631\u0639 \u0637\u0631\u064A\u0642\u0629 \u062A\u062E\u062A\u0628\u0631 \u0628\u064A\u0647\u0627 \u0641\u0643\u0631\u0629 \u062A\u0637\u0628\u064A\u0642\u061F', options: ['\u062A\u0628\u0646\u064A \u0643\u0644 \u062D\u0627\u062C\u0629 \u0627\u0644\u0623\u0648\u0644', '\u062A\u0639\u0645\u0644 \u0646\u0633\u062E\u0629 \u0635\u063A\u064A\u0631\u0629 \u0648\u062A\u062C\u0631\u0628\u0647\u0627', '\u062A\u0633\u062A\u0646\u0649 \u0641\u0644\u0648\u0633', '\u062A\u0634\u062A\u0631\u064A \u0633\u064A\u0631\u0641\u0631'], correct: 1 }
    ];

    var index = 0;
    var score = 0;
    var answered = false;

    var questionEl = document.getElementById('question');
    var optionsEl = document.getElementById('options');
    var progressEl = document.getElementById('progress');
    var scoreEl = document.getElementById('score');
    var feedbackEl = document.getElementById('feedback');
    var nextButton = document.getElementById('next');
    var quizCard = document.getElementById('quiz-card');
    var resultCard = document.getElementById('result-card');

    function render() {
        answered = false;
        var item = QUESTIONS[index];
        progressEl.textContent = '\u0633\u0624\u0627\u0644 ' + (index + 1) + ' \u0645\u0646 ' + QUESTIONS.length;
        scoreEl.textContent = String(score);
        questionEl.textContent = item.q;
        feedbackEl.textContent = '';
        nextButton.style.display = 'none';
        optionsEl.textContent = '';

        item.options.forEach(function (text, i) {
            var button = document.createElement('button');
            button.type = 'button';
            button.className = 'option';
            button.textContent = text;
            button.addEventListener('click', function () { answer(i, button); });
            optionsEl.appendChild(button);
        });
    }

    function answer(chosen, button) {
        if (answered) return;
        answered = true;
        var item = QUESTIONS[index];
        var buttons = optionsEl.querySelectorAll('button');
        buttons.forEach(function (b) { b.disabled = true; });
        buttons[item.correct].classList.add('correct');

        if (chosen === item.correct) {
            score += 1;
            feedbackEl.textContent = '\u0635\u062D \u2705';
        } else {
            button.classList.add('wrong');
            feedbackEl.textContent = '\u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D: ' + item.options[item.correct];
        }
        scoreEl.textContent = String(score);
        nextButton.style.display = 'block';
        nextButton.textContent = index === QUESTIONS.length - 1 ? '\u0634\u0648\u0641 \u0627\u0644\u0646\u062A\u064A\u062C\u0629' : '\u0627\u0644\u0633\u0624\u0627\u0644 \u0627\u0644\u0644\u064A \u0628\u0639\u062F\u0647';
    }

    nextButton.addEventListener('click', function () {
        index += 1;
        if (index < QUESTIONS.length) {
            render();
            return;
        }
        quizCard.style.display = 'none';
        resultCard.style.display = 'block';
        var percent = Math.round((score / QUESTIONS.length) * 100);
        document.getElementById('result-text').textContent = '\u062C\u0628\u062A ' + score + ' \u0645\u0646 ' + QUESTIONS.length + ' (' + percent + '\u066A)';
        document.getElementById('result-title').textContent = percent >= 70 ? '\u062A\u0645\u0627\u0645\u060C \u0639\u062F\u0651\u064A\u062A \u{1F3AF}' : '\u0645\u062D\u0627\u0648\u0644\u0629 \u0643\u0648\u064A\u0633\u0629\u060C \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A';
        document.getElementById('result-emoji').textContent = percent >= 70 ? '\u{1F389}' : '\u{1F4AA}';
    });

    document.getElementById('restart').addEventListener('click', function () {
        index = 0;
        score = 0;
        resultCard.style.display = 'none';
        quizCard.style.display = 'block';
        render();
    });

    render();
<\/script>
</body>
</html>
`}function $(){return`${l("\u0644\u0639\u0628\u0629 \u062B\u0639\u0628\u0627\u0646")}    <header class="top">
        <div>
            <h1>\u0644\u0639\u0628\u0629 \u062B\u0639\u0628\u0627\u0646</h1>
            <p class="sub">\u0643\u064F\u0644 \u0627\u0644\u0623\u0643\u0644\u060C \u0648\u0627\u0628\u0639\u062F \u0639\u0646 \u0627\u0644\u062D\u064A\u0637\u0629 \u0648\u0646\u0641\u0633\u0643</p>
        </div>
        <div class="card" style="padding:8px 14px;text-align:center">
            <div class="sub">\u0623\u0639\u0644\u0649 \u0646\u062A\u064A\u062C\u0629</div>
            <div class="big" id="best" style="font-size:20px;font-weight:600">0</div>
        </div>
    </header>

    <section class="card" style="position:relative;display:grid;place-items:center">
        <canvas id="board" width="320" height="320" style="width:100%;max-width:320px;height:auto;border-radius:12px;background:var(--bg)"></canvas>
        <div id="overlay" style="position:absolute;inset:0;display:grid;place-content:center;text-align:center;background:rgba(0,0,0,.45);border-radius:18px;color:#fff">
            <div style="font-size:20px;font-weight:600" id="overlay-title">\u062C\u0627\u0647\u0632\u061F</div>
            <div style="font-size:14px;opacity:.9;margin:6px 0 14px" id="overlay-text">\u0627\u0644\u0646\u0642\u0637: 0</div>
            <button class="btn primary" id="play" type="button">\u0627\u0628\u062F\u0623 \u0627\u0644\u0644\u0639\u0628</button>
        </div>
    </section>

    <section class="card">
        <div class="row-between">
            <div><div class="sub">\u0627\u0644\u0646\u0642\u0637</div><div class="big" id="score" style="font-size:20px;font-weight:600">0</div></div>
            <div class="dpad">
                <button class="btn icon-btn" data-dir="up" type="button" aria-label="\u0641\u0648\u0642">\u25B2</button>
                <div style="display:flex;gap:8px">
                    <button class="btn icon-btn" data-dir="right" type="button" aria-label="\u064A\u0645\u064A\u0646">\u25C0</button>
                    <button class="btn icon-btn" data-dir="down" type="button" aria-label="\u062A\u062D\u062A">\u25BC</button>
                    <button class="btn icon-btn" data-dir="left" type="button" aria-label="\u0634\u0645\u0627\u0644">\u25B6</button>
                </div>
            </div>
        </div>
    </section>

    <footer class="foot">\u0639\u0644\u0649 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0627\u0633\u062A\u062E\u062F\u0645 \u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u0623\u0633\u0647\u0645. \u0623\u0639\u0644\u0649 \u0646\u062A\u064A\u062C\u0629 \u0628\u062A\u062A\u062D\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632.</footer>

    <style>
        .dpad { display: flex; flex-direction: column; align-items: center; gap: 8px; }
    </style>
</div>

<script>
    var GRID = 20;
    var canvas = document.getElementById('board');
    var ctx = canvas.getContext('2d');
    var cell = canvas.width / GRID;

    var snake = [];
    var direction = { x: 1, y: 0 };
    var nextDirection = { x: 1, y: 0 };
    var food = { x: 5, y: 5 };
    var score = 0;
    var best = 0;
    var timer = null;
    var alive = false;

    var scoreEl = document.getElementById('score');
    var bestEl = document.getElementById('best');
    var overlay = document.getElementById('overlay');
    var overlayTitle = document.getElementById('overlay-title');
    var overlayText = document.getElementById('overlay-text');

    try {
        best = Number(localStorage.getItem('studio-snake-best') || 0) || 0;
    } catch (e) {
        best = 0;
    }
    bestEl.textContent = String(best);

    function reset() {
        snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
        direction = { x: 1, y: 0 };
        nextDirection = { x: 1, y: 0 };
        score = 0;
        scoreEl.textContent = '0';
        placeFood();
        draw();
    }

    function placeFood() {
        do {
            food = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
        } while (snake.some(function (part) { return part.x === food.x && part.y === food.y; }));
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--brand') || '#73a89a';
        snake.forEach(function (part, i) {
            ctx.globalAlpha = i === 0 ? 1 : 0.75;
            ctx.fillRect(part.x * cell + 1, part.y * cell + 1, cell - 2, cell - 2);
        });
        ctx.globalAlpha = 1;
        ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--danger') || '#cf4a44';
        ctx.beginPath();
        ctx.arc(food.x * cell + cell / 2, food.y * cell + cell / 2, cell / 2 - 2, 0, Math.PI * 2);
        ctx.fill();
    }

    function step() {
        direction = nextDirection;
        var head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

        var hitWall = head.x < 0 || head.y < 0 || head.x >= GRID || head.y >= GRID;
        var hitSelf = snake.some(function (part) { return part.x === head.x && part.y === head.y; });
        if (hitWall || hitSelf) return gameOver();

        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
            score += 1;
            scoreEl.textContent = String(score);
            placeFood();
            if (score % 5 === 0) {
                clearInterval(timer);
                timer = setInterval(step, Math.max(70, 160 - score * 4));
            }
        } else {
            snake.pop();
        }
        draw();
    }

    function gameOver() {
        alive = false;
        clearInterval(timer);
        if (score > best) {
            best = score;
            bestEl.textContent = String(best);
            try { localStorage.setItem('studio-snake-best', String(best)); } catch (e) {}
        }
        overlay.style.display = 'grid';
        overlayTitle.textContent = '\u062E\u0644\u0635\u062A \u0627\u0644\u0644\u0639\u0628\u0629';
        overlayText.textContent = '\u062C\u0628\u062A ' + score + ' \u0646\u0642\u0637\u0629. \u0623\u0639\u0644\u0649 \u0646\u062A\u064A\u062C\u0629: ' + best;
        document.getElementById('play').textContent = '\u0627\u0644\u0639\u0628 \u062A\u0627\u0646\u064A';
    }

    function start() {
        reset();
        overlay.style.display = 'none';
        alive = true;
        clearInterval(timer);
        timer = setInterval(step, 160);
    }

    document.getElementById('play').addEventListener('click', start);

    function turn(name) {
        if (!alive) return;
        if (name === 'up' && direction.y === 0) nextDirection = { x: 0, y: -1 };
        if (name === 'down' && direction.y === 0) nextDirection = { x: 0, y: 1 };
        if (name === 'left' && direction.x === 0) nextDirection = { x: -1, y: 0 };
        if (name === 'right' && direction.x === 0) nextDirection = { x: 1, y: 0 };
    }

    document.querySelectorAll('[data-dir]').forEach(function (button) {
        button.addEventListener('click', function () { turn(button.dataset.dir); });
    });

    document.addEventListener('keydown', function (event) {
        var map = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
        var name = map[event.key];
        if (!name) return;
        event.preventDefault();
        turn(name);
    });

    reset();
<\/script>
</body>
</html>
`}function T(){return`${l("\u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629")}    <header class="top" style="margin-bottom:8px">
        <div>
            <h1 style="font-size:15px;font-weight:600;letter-spacing:.04em">\u0627\u0633\u0645 \u0627\u0644\u0645\u0634\u0631\u0648\u0639</h1>
        </div>
        <a class="btn" href="#contact" style="text-decoration:none;display:inline-grid;place-items:center">\u062A\u0648\u0627\u0635\u0644</a>
    </header>

    <section style="padding:36px 0 28px">
        <p class="sub" style="margin:0 0 10px">\u062D\u0644 \u0628\u0633\u064A\u0637 \u0644\u0645\u0634\u0643\u0644\u0629 \u062D\u0642\u064A\u0642\u064A\u0629</p>
        <h2 style="font-size:34px;line-height:1.2;margin:0 0 14px;letter-spacing:-.02em">\u0627\u0628\u0646\u0650 \u062D\u0627\u062C\u0629 \u0627\u0644\u0646\u0627\u0633 \u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627</h2>
        <p style="font-size:17px;color:var(--muted);margin:0 0 22px;max-width:38ch">
            \u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629 \u0628\u062A\u0634\u0631\u062D \u0641\u0643\u0631\u062A\u0643 \u0641\u064A \u0646\u0635 \u062F\u0642\u064A\u0642\u0629: \u0625\u064A\u0647 \u0627\u0644\u0645\u0634\u0643\u0644\u0629\u060C \u0625\u064A\u0647 \u0627\u0644\u062D\u0644\u060C \u0648\u0625\u0632\u0627\u064A \u0627\u0644\u0646\u0627\u0633 \u062A\u0648\u0635\u0644\u0643.
        </p>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
            <a class="btn primary" href="#contact" style="text-decoration:none;display:inline-grid;place-items:center;padding:0 22px">\u0627\u0628\u062F\u0623 \u062F\u0644\u0648\u0642\u062A\u064A</a>
            <a class="btn" href="#features" style="text-decoration:none;display:inline-grid;place-items:center;padding:0 22px">\u0627\u0639\u0631\u0641 \u0623\u0643\u062A\u0631</a>
        </div>
    </section>

    <section class="card" id="features">
        <h3 style="margin:0 0 14px;font-size:18px">\u0644\u064A\u0647 \u062F\u0647 \u0645\u0641\u064A\u062F\u061F</h3>
        <div class="grid">
            <div>
                <div style="font-size:22px">\u26A1</div>
                <strong>\u0633\u0631\u064A\u0639</strong>
                <p class="sub" style="margin:4px 0 0">\u0628\u062A\u0648\u0635\u0644 \u0644\u0644\u0641\u0643\u0631\u0629 \u0645\u0646 \u063A\u064A\u0631 \u062E\u0637\u0648\u0627\u062A \u0632\u064A\u0627\u062F\u0629.</p>
            </div>
            <div>
                <div style="font-size:22px">\u{1F3AF}</div>
                <strong>\u0645\u0631\u0643\u0651\u0632</strong>
                <p class="sub" style="margin:4px 0 0">\u0643\u0644 \u0642\u0633\u0645 \u0628\u064A\u0642\u0648\u0644 \u062D\u0627\u062C\u0629 \u0648\u0627\u062D\u062F\u0629 \u0648\u0627\u0636\u062D\u0629.</p>
            </div>
            <div>
                <div style="font-size:22px">\u{1F4F1}</div>
                <strong>\u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644</strong>
                <p class="sub" style="margin:4px 0 0">\u0628\u064A\u0634\u062A\u063A\u0644 \u062D\u0644\u0648 \u0639\u0644\u0649 \u0623\u064A \u0634\u0627\u0634\u0629.</p>
            </div>
            <div>
                <div style="font-size:22px">\u{1F512}</div>
                <strong>\u0628\u0633\u064A\u0637</strong>
                <p class="sub" style="margin:4px 0 0">\u0645\u0644\u0641 \u0648\u0627\u062D\u062F\u060C \u0645\u0646 \u063A\u064A\u0631 \u062A\u0639\u0642\u064A\u062F.</p>
            </div>
        </div>
    </section>

    <section class="card" style="display:flex;justify-content:space-between;text-align:center;gap:10px">
        <div style="flex:1"><div class="big" style="font-size:24px;font-weight:600">\u0663</div><div class="sub">\u062F\u0642\u0627\u064A\u0642 \u062A\u0628\u062F\u0623</div></div>
        <div style="flex:1"><div class="big" style="font-size:24px;font-weight:600">\u0661\u0660\u0660\u066A</div><div class="sub">\u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644</div></div>
        <div style="flex:1"><div class="big" style="font-size:24px;font-weight:600">\u0660</div><div class="sub">\u0645\u0643\u062A\u0628\u0627\u062A \u062E\u0627\u0631\u062C\u064A\u0629</div></div>
    </section>

    <section class="card" id="contact">
        <h3 style="margin:0 0 6px;font-size:18px">\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0627\u064A\u0627</h3>
        <p class="sub" style="margin:0 0 14px">\u0627\u0628\u0639\u062A \u0631\u0633\u0627\u0644\u0629 \u0648\u0623\u0646\u0627 \u0628\u0631\u062F \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u064A\u0648\u0645.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
            <a class="btn primary" href="mailto:you@example.com" style="text-decoration:none;display:inline-grid;place-items:center;padding:0 18px">\u0625\u064A\u0645\u064A\u0644</a>
            <a class="btn" href="https://wa.me/201000000000" style="text-decoration:none;display:inline-grid;place-items:center;padding:0 18px">\u0648\u0627\u062A\u0633\u0627\u0628</a>
        </div>
    </section>

    <footer class="foot">\xA9 <span id="year"></span> \u0627\u0633\u0645 \u0627\u0644\u0645\u0634\u0631\u0648\u0639. \u063A\u064A\u0651\u0631 \u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0644\u064A\u0646\u0643\u0627\u062A \u0645\u0646 \u0627\u0644\u0643\u0648\u062F.</footer>
</div>

<script>
    document.getElementById('year').textContent = String(new Date().getFullYear());
<\/script>
</body>
</html>
`}var te=e=>e==="number"?"REAL":"TEXT";function A(e){let t=e.fields.map(i=>`    ${i.key} ${i.type==="bool"?"INTEGER NOT NULL DEFAULT 0":te(i.type)}`).join(`,
`),r=e.fields.map(i=>i.key).join(", "),n=e.fields.map(i=>"?").join(", "),o=e.fields.map(i=>i.type==="bool"?"0":`request.form.get("${i.key}", "").strip()`).join(`,
            `),a=e.fields.some(i=>i.type==="bool"),p=e.fields[0].key,c=a?"done, id DESC":"id DESC",s=e.fields.filter(i=>i.type!=="bool").map(i=>{if(i.type==="select"){let W=(i.options||[]).map(Q=>`<option>{{ '${Q}' }}</option>`).join("");return`                <label class="field"><span>${i.ar}</span><select name="${i.key}">${W}</select></label>`}let K=i.type==="number"?"number":i.type==="date"?"date":"text",J=i.type==="number"?' step="any"':"";return`                <label class="field"><span>${i.ar}</span><input name="${i.key}" type="${K}"${J} placeholder="${i.hint||""}"></label>`}).join(`
`),G=e.fields.filter(i=>i.type!=="bool").slice(1).map(i=>i.type==="date"?`                {% if item.${i.key} %}<span class="chip">{{ item.${i.key} }}</span>{% endif %}`:i.type==="number"?`                {% if item.${i.key} is not none and item.${i.key} != '' %}<span class="chip">{{ item.${i.key} }}</span>{% endif %}`:`                {% if item.${i.key} %}<span class="chip">{{ item.${i.key} }}</span>{% endif %}`).join(`
`),U=`"""${e.ar} \u2014 Flask + SQLite.

\u0634\u063A\u0651\u0644\u0647:
    pip install flask
    python app.py
\u0628\u0639\u062F\u0647\u0627 \u0627\u0641\u062A\u062D http://127.0.0.1:5000
"""
import sqlite3

from flask import Flask, redirect, render_template, request, url_for

app = Flask(__name__)
DB_PATH = "${e.id}.db"


def get_db() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    conn = get_db()
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS ${e.entityPluralEn} (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
${t}
        )
        """
    )
    conn.commit()
    conn.close()


@app.route("/")
def index():
    query = request.args.get("q", "").strip()
    conn = get_db()
    if query:
        rows = conn.execute(
            "SELECT * FROM ${e.entityPluralEn} WHERE ${p} LIKE ? ORDER BY ${c}",
            ("%" + query + "%",),
        ).fetchall()
    else:
        rows = conn.execute("SELECT * FROM ${e.entityPluralEn} ORDER BY ${c}").fetchall()
    conn.close()
    return render_template("index.html", items=rows, query=query)


@app.post("/add")
def add():
    conn = get_db()
    conn.execute(
        "INSERT INTO ${e.entityPluralEn} (${r}) VALUES (${n})",
        (
            ${o},
        ),
    )
    conn.commit()
    conn.close()
    return redirect(url_for("index"))


${a?`@app.post("/toggle/<int:item_id>")
def toggle(item_id: int):
    conn = get_db()
    conn.execute("UPDATE ${e.entityPluralEn} SET done = 1 - done WHERE id = ?", (item_id,))
    conn.commit()
    conn.close()
    return redirect(url_for("index"))


`:""}@app.post("/delete/<int:item_id>")
def delete(item_id: int):
    conn = get_db()
    conn.execute("DELETE FROM ${e.entityPluralEn} WHERE id = ?", (item_id,))
    conn.commit()
    conn.close()
    return redirect(url_for("index"))


if __name__ == "__main__":
    init_db()
    app.run(debug=True)
`,H=`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${e.ar}</title>
    <style>${h}    </style>
</head>
<body>
<div class="wrap">
    <header class="top">
        <div>
            <h1>${e.ar}</h1>
            <p class="sub">{{ items|length }} ${e.entityAr}</p>
        </div>
    </header>

    <form class="card" method="post" action="{{ url_for('add') }}" autocomplete="off">
        <div class="grid">
${s}
        </div>
        <div style="margin-top:14px">
            <button class="btn primary" type="submit">\u0625\u0636\u0627\u0641\u0629</button>
        </div>
    </form>

    <form class="toolbar" method="get" action="{{ url_for('index') }}">
        <input name="q" type="text" placeholder="\u0627\u0628\u062D\u062B..." value="{{ query }}">
        <button class="btn" type="submit">\u0628\u062D\u062B</button>
    </form>

    <ul class="list">
        {% for item in items %}
        <li class="item{% if item.done %} is-done{% endif %}">
            <div class="item-main">
                <div class="item-title">{{ item.${p} }}</div>
                <div class="item-meta">
${G}
                </div>
            </div>
${a?`            <form method="post" action="{{ url_for('toggle', item_id=item.id) }}">
                <button class="btn icon-btn" type="submit" title="\u0639\u0644\u0651\u0645\u0647\u0627">{% if item.done %}\u21A9\uFE0F{% else %}\u2705{% endif %}</button>
            </form>
`:""}            <form method="post" action="{{ url_for('delete', item_id=item.id) }}">
                <button class="btn icon-btn danger" type="submit" title="\u062D\u0630\u0641">\u{1F5D1}\uFE0F</button>
            </form>
        </li>
        {% else %}
        <li class="empty">\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 ${e.entityAr}. \u0623\u0636\u0641 \u0623\u0648\u0644 \u0648\u0627\u062D\u062F \u0645\u0646 \u0627\u0644\u0641\u0648\u0631\u0645 \u0641\u0648\u0642.</li>
        {% endfor %}
    </ul>

    <footer class="foot">Flask + SQLite. \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0641\u064A \u0645\u0644\u0641 ${e.id}.db \u062C\u0627\u0646\u0628 \u0627\u0644\u0645\u0634\u0631\u0648\u0639.</footer>
</div>
</body>
</html>
`;return[{name:"app.py",code:U},{name:"templates/index.html",code:H}]}function C(e){return[{name:"app.py",code:`"""REST API \u2014 Flask\u060C \u0628\u064A\u0627\u0646\u0627\u062A \u0641\u064A \u0645\u0644\u0641 JSON.

\u0634\u063A\u0651\u0644\u0647:
    pip install flask
    python app.py

\u0627\u0644\u0623\u0645\u062B\u0644\u0629:
    curl http://127.0.0.1:5000/${e.entityPluralEn}
    curl -X POST http://127.0.0.1:5000/${e.entityPluralEn} -H "Content-Type: application/json" -d '{"title": "\u0623\u0648\u0644 ${e.entityAr}"}'
"""
import json
import os
import uuid

from flask import Flask, jsonify, request

app = Flask(__name__)
DATA_FILE = "data.json"
REQUIRED = ["title"]


def load_items() -> list:
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, encoding="utf-8") as handle:
        try:
            return json.load(handle)
        except json.JSONDecodeError:
            return []


def save_items(items: list) -> None:
    with open(DATA_FILE, "w", encoding="utf-8") as handle:
        json.dump(items, handle, ensure_ascii=False, indent=2)


@app.get("/${e.entityPluralEn}")
def list_items():
    return jsonify(load_items())


@app.get("/${e.entityPluralEn}/<item_id>")
def get_item(item_id: str):
    item = next((row for row in load_items() if row["id"] == item_id), None)
    if item is None:
        return jsonify({"error": "\u0645\u0634 \u0645\u0648\u062C\u0648\u062F"}), 404
    return jsonify(item)


@app.post("/${e.entityPluralEn}")
def create_item():
    payload = request.get_json(silent=True) or {}
    missing = [field for field in REQUIRED if not str(payload.get(field, "")).strip()]
    if missing:
        return jsonify({"error": "\u0646\u0627\u0642\u0635: " + ", ".join(missing)}), 400
    item = {"id": uuid.uuid4().hex[:8], **payload}
    items = load_items()
    items.append(item)
    save_items(items)
    return jsonify(item), 201


@app.put("/${e.entityPluralEn}/<item_id>")
def update_item(item_id: str):
    payload = request.get_json(silent=True) or {}
    items = load_items()
    for index, row in enumerate(items):
        if row["id"] == item_id:
            items[index] = {**row, **payload, "id": item_id}
            save_items(items)
            return jsonify(items[index])
    return jsonify({"error": "\u0645\u0634 \u0645\u0648\u062C\u0648\u062F"}), 404


@app.delete("/${e.entityPluralEn}/<item_id>")
def delete_item(item_id: str):
    items = load_items()
    remaining = [row for row in items if row["id"] != item_id]
    if len(remaining) == len(items):
        return jsonify({"error": "\u0645\u0634 \u0645\u0648\u062C\u0648\u062F"}), 404
    save_items(remaining)
    return "", 204


if __name__ == "__main__":
    app.run(debug=True, port=5000)
`}]}function j(){return[{name:"bot.py",code:`"""\u0628\u0648\u062A \u062A\u0644\u064A\u062C\u0631\u0627\u0645 \u2014 \u0645\u0646 \u063A\u064A\u0631 \u0645\u0643\u062A\u0628\u0627\u062A \u0632\u064A\u0627\u062F\u0629.

1) \u0627\u0639\u0645\u0644 \u0628\u0648\u062A \u0645\u0646 @BotFather \u0648\u062E\u062F \u0627\u0644\u062A\u0648\u0643\u0646.
2) \u0634\u063A\u0651\u0644\u0647:
    pip install requests
    BOT_TOKEN=xxxx python bot.py

\u0627\u0644\u0623\u0648\u0627\u0645\u0631: /start \u0648 /add \u0648 /list \u0648 /del
"""
import json
import os
import time

import requests

TOKEN = os.environ.get("BOT_TOKEN", "")
API = "https://api.telegram.org/bot" + TOKEN
DATA_FILE = "items.json"


def load_items() -> list:
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, encoding="utf-8") as handle:
        try:
            return json.load(handle)
        except json.JSONDecodeError:
            return []


def save_items(items: list) -> None:
    with open(DATA_FILE, "w", encoding="utf-8") as handle:
        json.dump(items, handle, ensure_ascii=False, indent=2)


def send(chat_id: int, text: str) -> None:
    requests.post(API + "/sendMessage", json={"chat_id": chat_id, "text": text, "parse_mode": "HTML"}, timeout=30)


def handle(chat_id: int, text: str) -> None:
    text = text.strip()
    items = load_items()

    if text in ("/start", "/help"):
        send(chat_id, "\u0623\u0647\u0644\u0627\u064B \u{1F44B}\\n/add \u0646\u0635 \u2014 \u062A\u0636\u064A\u0641 \u0639\u0646\u0635\u0631\\n/list \u2014 \u062A\u0634\u0648\u0641 \u0627\u0644\u0642\u0627\u0626\u0645\u0629\\n/del \u0631\u0642\u0645 \u2014 \u062A\u062D\u0630\u0641 \u0639\u0646\u0635\u0631")
        return

    if text.startswith("/add"):
        value = text[4:].strip()
        if not value:
            send(chat_id, "\u0627\u0643\u062A\u0628 \u0627\u0644\u0639\u0646\u0635\u0631 \u0628\u0639\u062F \u0627\u0644\u0623\u0645\u0631\u060C \u0645\u062B\u0627\u0644: /add \u0623\u0631\u0627\u062C\u0639 \u0627\u0644\u062F\u0631\u0633")
            return
        items.append(value)
        save_items(items)
        send(chat_id, "\u0627\u062A\u0636\u0627\u0641 \u2705 \u0627\u0644\u0639\u062F\u062F \u0628\u0642\u0649 " + str(len(items)))
        return

    if text.startswith("/list"):
        if not items:
            send(chat_id, "\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0641\u0627\u0636\u064A\u0629. \u0627\u0628\u0639\u062A /add \u0639\u0646\u0635\u0631")
            return
        lines = [str(index + 1) + ". " + item for index, item in enumerate(items)]
        send(chat_id, "\\n".join(lines))
        return

    if text.startswith("/del"):
        raw = text[4:].strip()
        if not raw.isdigit() or not 1 <= int(raw) <= len(items):
            send(chat_id, "\u0627\u0628\u0639\u062A \u0631\u0642\u0645 \u0645\u0646 /list\u060C \u0645\u062B\u0627\u0644: /del 2")
            return
        removed = items.pop(int(raw) - 1)
        save_items(items)
        send(chat_id, "\u0627\u062A\u062D\u0630\u0641: " + removed)
        return

    send(chat_id, "\u0645\u0634 \u0641\u0627\u0647\u0645 \u0627\u0644\u0623\u0645\u0631. \u0627\u0628\u0639\u062A /help")


def main() -> None:
    if not TOKEN:
        raise SystemExit("\u062D\u0637 \u0627\u0644\u062A\u0648\u0643\u0646 \u0641\u064A BOT_TOKEN")
    offset = None
    print("\u0627\u0644\u0628\u0648\u062A \u0634\u063A\u0627\u0644...")
    while True:
        try:
            response = requests.get(API + "/getUpdates", params={"timeout": 30, "offset": offset}, timeout=40)
            for update in response.json().get("result", []):
                offset = update["update_id"] + 1
                message = update.get("message") or {}
                chat_id = message.get("chat", {}).get("id")
                text = message.get("text", "")
                if chat_id and text:
                    handle(chat_id, text)
        except requests.RequestException as error:
            print("\u0645\u0634\u0643\u0644\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644:", error)
            time.sleep(3)


if __name__ == "__main__":
    main()
`}]}function B(){return[{name:"organize.py",code:`"""\u0633\u0643\u0631\u0628\u062A \u062A\u0631\u062A\u064A\u0628 \u0641\u0648\u0644\u062F\u0631: \u0643\u0644 \u0646\u0648\u0639 \u0645\u0644\u0641\u0627\u062A \u0641\u064A \u0641\u0648\u0644\u062F\u0631\u0647.

\u062C\u0631\u0651\u0628\u0647 \u0627\u0644\u0623\u0648\u0644 \u0645\u0646 \u063A\u064A\u0631 \u0645\u0627 \u064A\u0646\u0642\u0644 \u062D\u0627\u062C\u0629:
    python organize.py ~/Downloads --dry-run

\u0648\u0628\u0639\u062F\u064A\u0646 \u0646\u0641\u0651\u0630:
    python organize.py ~/Downloads
"""
import argparse
import shutil
from collections import Counter
from pathlib import Path

CATEGORIES = {
    "\u0635\u0648\u0631": {".jpg", ".jpeg", ".png", ".gif", ".webp", ".heic", ".svg"},
    "\u0641\u064A\u062F\u064A\u0648": {".mp4", ".mov", ".mkv", ".avi", ".webm"},
    "\u0645\u0633\u062A\u0646\u062F\u0627\u062A": {".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".txt", ".md"},
    "\u0635\u0648\u062A": {".mp3", ".wav", ".m4a", ".ogg"},
    "\u0623\u0631\u0634\u064A\u0641": {".zip", ".rar", ".7z", ".tar", ".gz"},
    "\u0628\u0631\u0627\u0645\u062C": {".exe", ".msi", ".dmg", ".apk"},
}


def category_for(path: Path) -> str:
    suffix = path.suffix.lower()
    for name, extensions in CATEGORIES.items():
        if suffix in extensions:
            return name
    return "\u062A\u0627\u0646\u064A"


def main() -> None:
    parser = argparse.ArgumentParser(description="\u064A\u0631\u062A\u0628 \u0645\u0644\u0641\u0627\u062A \u0641\u0648\u0644\u062F\u0631 \u0641\u064A \u0645\u062C\u0644\u062F\u0627\u062A \u062D\u0633\u0628 \u0627\u0644\u0646\u0648\u0639")
    parser.add_argument("folder", help="\u0627\u0644\u0641\u0648\u0644\u062F\u0631 \u0627\u0644\u0644\u064A \u0639\u0627\u064A\u0632 \u062A\u0631\u062A\u0628\u0647")
    parser.add_argument("--dry-run", action="store_true", help="\u064A\u0639\u0631\u0636 \u0627\u0644\u0644\u064A \u0647\u064A\u0639\u0645\u0644\u0647 \u0645\u0646 \u063A\u064A\u0631 \u0645\u0627 \u064A\u0646\u0642\u0644")
    args = parser.parse_args()

    root = Path(args.folder).expanduser()
    if not root.is_dir():
        raise SystemExit("\u0645\u0634 \u0644\u0627\u0642\u064A \u0627\u0644\u0641\u0648\u0644\u062F\u0631: " + str(root))

    moved = Counter()
    for item in sorted(root.iterdir()):
        if item.is_dir() or item.name.startswith("."):
            continue
        target_dir = root / category_for(item)
        target = target_dir / item.name
        if target.exists():
            print("\u0627\u062A\u062E\u0637\u0649 (\u0645\u0648\u062C\u0648\u062F):", item.name)
            continue
        print(("\u0647\u064A\u0646\u0642\u0644" if args.dry_run else "\u0628\u064A\u0646\u0642\u0644"), item.name, "\u2192", target_dir.name + "/")
        if not args.dry_run:
            target_dir.mkdir(exist_ok=True)
            shutil.move(str(item), str(target))
        moved[target_dir.name] += 1

    print()
    print("\u0627\u0644\u0645\u0644\u0641\u0627\u062A:", sum(moved.values()))
    for name, count in moved.most_common():
        print("-", name + ":", count)
    if args.dry_run:
        print("(\u062F\u064A \u062A\u062C\u0631\u0628\u0629\u060C \u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0627\u062A\u0646\u0642\u0644\u062A)")


if __name__ == "__main__":
    main()
`}]}function D(e){return[{name:"server.js",code:`// REST API \u2014 Express\u060C \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0641\u064A data.json
// \u0634\u063A\u0651\u0644\u0647:  npm install express  \u062B\u0645  node server.js
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(express.json());

function loadItems() {
    try {
        return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    } catch (error) {
        return [];
    }
}

function saveItems(items) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2), 'utf8');
}

function nextId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

app.get('/${e.entityPluralEn}', (req, res) => {
    res.json(loadItems());
});

app.get('/${e.entityPluralEn}/:id', (req, res) => {
    const item = loadItems().find((row) => row.id === req.params.id);
    if (!item) return res.status(404).json({ error: '\u0645\u0634 \u0645\u0648\u062C\u0648\u062F' });
    res.json(item);
});

app.post('/${e.entityPluralEn}', (req, res) => {
    const title = String(req.body.title || '').trim();
    if (!title) return res.status(400).json({ error: '\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0645\u0637\u0644\u0648\u0628' });
    const item = { id: nextId(), ...req.body, title };
    const items = loadItems();
    items.push(item);
    saveItems(items);
    res.status(201).json(item);
});

app.put('/${e.entityPluralEn}/:id', (req, res) => {
    const items = loadItems();
    const index = items.findIndex((row) => row.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: '\u0645\u0634 \u0645\u0648\u062C\u0648\u062F' });
    items[index] = { ...items[index], ...req.body, id: req.params.id };
    saveItems(items);
    res.json(items[index]);
});

app.delete('/${e.entityPluralEn}/:id', (req, res) => {
    const items = loadItems();
    const remaining = items.filter((row) => row.id !== req.params.id);
    if (remaining.length === items.length) return res.status(404).json({ error: '\u0645\u0634 \u0645\u0648\u062C\u0648\u062F' });
    saveItems(remaining);
    res.status(204).end();
});

app.listen(PORT, () => {
    console.log('\u0627\u0644\u0633\u064A\u0631\u0641\u0631 \u0634\u063A\u0627\u0644 \u0639\u0644\u0649 http://localhost:' + PORT);
});
`}]}function O(){return[{name:"bot.js",code:`// \u0628\u0648\u062A \u062A\u0644\u064A\u062C\u0631\u0627\u0645 \u2014 \u0645\u0646 \u063A\u064A\u0631 \u0645\u0643\u062A\u0628\u0627\u062A \u0632\u064A\u0627\u062F\u0629 (Node 18+)
// BOT_TOKEN=xxxx node bot.js
const fs = require('fs');

const TOKEN = process.env.BOT_TOKEN;
const API = 'https://api.telegram.org/bot' + TOKEN;
const DATA_FILE = 'items.json';

if (!TOKEN) {
    console.error('\u062D\u0637 \u0627\u0644\u062A\u0648\u0643\u0646: BOT_TOKEN=xxxx node bot.js');
    process.exit(1);
}

function loadItems() {
    try {
        return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    } catch (error) {
        return [];
    }
}

function saveItems(items) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2), 'utf8');
}

async function send(chatId, text) {
    await fetch(API + '/sendMessage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' }),
    });
}

function handle(chatId, text) {
    const items = loadItems();
    const command = text.trim();

    if (command === '/start' || command === '/help') {
        return send(chatId, '\u0623\u0647\u0644\u0627\u064B \u{1F44B}\\n/add \u0646\u0635 \u2014 \u062A\u0636\u064A\u0641 \u0639\u0646\u0635\u0631\\n/list \u2014 \u062A\u0634\u0648\u0641 \u0627\u0644\u0642\u0627\u0626\u0645\u0629\\n/del \u0631\u0642\u0645 \u2014 \u062A\u062D\u0630\u0641 \u0639\u0646\u0635\u0631');
    }

    if (command.startsWith('/add')) {
        const value = command.slice(4).trim();
        if (!value) return send(chatId, '\u0627\u0643\u062A\u0628 \u0627\u0644\u0639\u0646\u0635\u0631 \u0628\u0639\u062F \u0627\u0644\u0623\u0645\u0631\u060C \u0645\u062B\u0627\u0644: /add \u0623\u0631\u0627\u062C\u0639 \u0627\u0644\u062F\u0631\u0633');
        items.push(value);
        saveItems(items);
        return send(chatId, '\u0627\u062A\u0636\u0627\u0641 \u2705 \u0627\u0644\u0639\u062F\u062F \u0628\u0642\u0649 ' + items.length);
    }

    if (command.startsWith('/list')) {
        if (!items.length) return send(chatId, '\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0641\u0627\u0636\u064A\u0629. \u0627\u0628\u0639\u062A /add \u0639\u0646\u0635\u0631');
        return send(chatId, items.map((item, index) => (index + 1) + '. ' + item).join('\\n'));
    }

    if (command.startsWith('/del')) {
        const raw = command.slice(4).trim();
        const position = Number(raw);
        if (!Number.isInteger(position) || position < 1 || position > items.length) {
            return send(chatId, '\u0627\u0628\u0639\u062A \u0631\u0642\u0645 \u0645\u0646 /list\u060C \u0645\u062B\u0627\u0644: /del 2');
        }
        const removed = items.splice(position - 1, 1)[0];
        saveItems(items);
        return send(chatId, '\u0627\u062A\u062D\u0630\u0641: ' + removed);
    }

    return send(chatId, '\u0645\u0634 \u0641\u0627\u0647\u0645 \u0627\u0644\u0623\u0645\u0631. \u0627\u0628\u0639\u062A /help');
}

async function poll() {
    let offset;
    console.log('\u0627\u0644\u0628\u0648\u062A \u0634\u063A\u0627\u0644...');
    while (true) {
        try {
            const response = await fetch(API + '/getUpdates?timeout=30' + (offset ? '&offset=' + offset : ''));
            const data = await response.json();
            for (const update of data.result || []) {
                offset = update.update_id + 1;
                const message = update.message || {};
                if (message.chat && message.text) {
                    await handle(message.chat.id, message.text);
                }
            }
        } catch (error) {
            console.error('\u0645\u0634\u0643\u0644\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644:', error.message);
            await new Promise((resolve) => setTimeout(resolve, 3000));
        }
    }
}

poll();
`}]}function L(){return[{name:"organize.js",code:`// \u0633\u0643\u0631\u0628\u062A \u062A\u0631\u062A\u064A\u0628 \u0641\u0648\u0644\u062F\u0631 \u062D\u0633\u0628 \u0646\u0648\u0639 \u0627\u0644\u0645\u0644\u0641
// \u062C\u0631\u0651\u0628 \u0645\u0646 \u063A\u064A\u0631 \u0646\u0642\u0644:  node organize.js ~/Downloads --dry-run
const fs = require('fs/promises');
const path = require('path');

const CATEGORIES = {
    '\u0635\u0648\u0631': ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.heic', '.svg'],
    '\u0641\u064A\u062F\u064A\u0648': ['.mp4', '.mov', '.mkv', '.avi', '.webm'],
    '\u0645\u0633\u062A\u0646\u062F\u0627\u062A': ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx', '.txt', '.md'],
    '\u0635\u0648\u062A': ['.mp3', '.wav', '.m4a', '.ogg'],
    '\u0623\u0631\u0634\u064A\u0641': ['.zip', '.rar', '.7z', '.tar', '.gz'],
    '\u0628\u0631\u0627\u0645\u062C': ['.exe', '.msi', '.dmg', '.apk'],
};

function categoryFor(file) {
    const extension = path.extname(file).toLowerCase();
    for (const [name, extensions] of Object.entries(CATEGORIES)) {
        if (extensions.includes(extension)) return name;
    }
    return '\u062A\u0627\u0646\u064A';
}

async function exists(target) {
    try {
        await fs.access(target);
        return true;
    } catch (error) {
        return false;
    }
}

async function main() {
    const args = process.argv.slice(2);
    const dryRun = args.includes('--dry-run');
    const folder = args.find((arg) => !arg.startsWith('--'));
    if (!folder) {
        console.error('\u0627\u0643\u062A\u0628 \u0645\u0633\u0627\u0631 \u0627\u0644\u0641\u0648\u0644\u062F\u0631: node organize.js ~/Downloads');
        process.exit(1);
    }

    const root = path.resolve(folder.replace('~', process.env.HOME));
    const entries = await fs.readdir(root, { withFileTypes: true });
    const counts = {};

    for (const entry of entries) {
        if (!entry.isFile() || entry.name.startsWith('.')) continue;
        const category = categoryFor(entry.name);
        const targetDir = path.join(root, category);
        const target = path.join(targetDir, entry.name);
        if (await exists(target)) {
            console.log('\u0627\u062A\u062E\u0637\u0649 (\u0645\u0648\u062C\u0648\u062F):', entry.name);
            continue;
        }
        console.log((dryRun ? '\u0647\u064A\u0646\u0642\u0644' : '\u0628\u064A\u0646\u0642\u0644'), entry.name, '\u2192', category + '/');
        if (!dryRun) {
            await fs.mkdir(targetDir, { recursive: true });
            await fs.rename(path.join(root, entry.name), target);
        }
        counts[category] = (counts[category] || 0) + 1;
    }

    console.log('\\n\u0627\u0644\u0645\u0644\u0641\u0627\u062A:', Object.values(counts).reduce((a, b) => a + b, 0));
    for (const [name, count] of Object.entries(counts)) console.log('-', name + ':', count);
    if (dryRun) console.log('(\u062F\u064A \u062A\u062C\u0631\u0628\u0629\u060C \u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0627\u062A\u0646\u0642\u0644\u062A)');
}

main().catch((error) => {
    console.error('\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629:', error.message);
    process.exit(1);
});
`}]}function P(e){return[{name:"main.go",code:`// REST API \u2014 Go\u060C \u0645\u0646 \u063A\u064A\u0631 \u0623\u064A \u0645\u0643\u062A\u0628\u0627\u062A \u062E\u0627\u0631\u062C\u064A\u0629.
// \u0634\u063A\u0651\u0644\u0647:  go run main.go
package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"
)

type Item struct {
	ID    string \`json:"id"\`
	Title string \`json:"title"\`
	Note  string \`json:"note,omitempty"\`
}

type Store struct {
	mu    sync.Mutex
	items []Item
	file  string
}

func NewStore(file string) *Store {
	store := &Store{file: file}
	if data, err := os.ReadFile(file); err == nil {
		_ = json.Unmarshal(data, &store.items)
	}
	return store
}

func (s *Store) save() {
	data, err := json.MarshalIndent(s.items, "", "  ")
	if err == nil {
		_ = os.WriteFile(s.file, data, 0o644)
	}
}

func writeJSON(w http.ResponseWriter, status int, value any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(value)
}

func main() {
	store := NewStore("data.json")
	mux := http.NewServeMux()

	mux.HandleFunc("/${e.entityPluralEn}", func(w http.ResponseWriter, r *http.Request) {
		store.mu.Lock()
		defer store.mu.Unlock()

		switch r.Method {
		case http.MethodGet:
			writeJSON(w, http.StatusOK, store.items)
		case http.MethodPost:
			var input Item
			if err := json.NewDecoder(r.Body).Decode(&input); err != nil || strings.TrimSpace(input.Title) == "" {
				writeJSON(w, http.StatusBadRequest, map[string]string{"error": "\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0645\u0637\u0644\u0648\u0628"})
				return
			}
			input.ID = strconv.FormatInt(time.Now().UnixNano(), 36)
			store.items = append(store.items, input)
			store.save()
			writeJSON(w, http.StatusCreated, input)
		default:
			writeJSON(w, http.StatusMethodNotAllowed, map[string]string{"error": "\u0637\u0631\u064A\u0642\u0629 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u0629"})
		}
	})

	mux.HandleFunc("/${e.entityPluralEn}/", func(w http.ResponseWriter, r *http.Request) {
		id := strings.TrimPrefix(r.URL.Path, "/${e.entityPluralEn}/")
		store.mu.Lock()
		defer store.mu.Unlock()

		index := -1
		for i, item := range store.items {
			if item.ID == id {
				index = i
				break
			}
		}
		if index == -1 {
			writeJSON(w, http.StatusNotFound, map[string]string{"error": "\u0645\u0634 \u0645\u0648\u062C\u0648\u062F"})
			return
		}

		switch r.Method {
		case http.MethodGet:
			writeJSON(w, http.StatusOK, store.items[index])
		case http.MethodPut:
			var input Item
			if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
				writeJSON(w, http.StatusBadRequest, map[string]string{"error": "JSON \u063A\u0644\u0637"})
				return
			}
			input.ID = id
			store.items[index] = input
			store.save()
			writeJSON(w, http.StatusOK, input)
		case http.MethodDelete:
			store.items = append(store.items[:index], store.items[index+1:]...)
			store.save()
			w.WriteHeader(http.StatusNoContent)
		default:
			writeJSON(w, http.StatusMethodNotAllowed, map[string]string{"error": "\u0637\u0631\u064A\u0642\u0629 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u0629"})
		}
	})

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	fmt.Println("\u0627\u0644\u0633\u064A\u0631\u0641\u0631 \u0634\u063A\u0627\u0644 \u0639\u0644\u0649 http://localhost:" + port)
	log.Fatal(http.ListenAndServe(":"+port, mux))
}
`}]}function F(){return[{name:"organize.sh",code:`#!/usr/bin/env bash
# \u062A\u0631\u062A\u064A\u0628 \u0641\u0648\u0644\u062F\u0631 \u062D\u0633\u0628 \u0646\u0648\u0639 \u0627\u0644\u0645\u0644\u0641.
# \u062A\u062C\u0631\u0628\u0629 \u0645\u0646 \u063A\u064A\u0631 \u0646\u0642\u0644:  ./organize.sh ~/Downloads --dry-run
set -euo pipefail

folder="\${1:-}"
dry_run="\${2:-}"

if [[ -z "$folder" ]]; then
    echo "\u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645: $0 <\u0627\u0644\u0641\u0648\u0644\u062F\u0631> [--dry-run]"
    exit 1
fi

if [[ ! -d "$folder" ]]; then
    echo "\u0645\u0634 \u0644\u0627\u0642\u064A \u0627\u0644\u0641\u0648\u0644\u062F\u0631: $folder"
    exit 1
fi

declare -A counts=()

category_for() {
    local ext="\${1,,}"
    case "$ext" in
        jpg|jpeg|png|gif|webp|heic|svg) echo "\u0635\u0648\u0631" ;;
        mp4|mov|mkv|avi|webm) echo "\u0641\u064A\u062F\u064A\u0648" ;;
        pdf|doc|docx|xls|xlsx|ppt|pptx|txt|md) echo "\u0645\u0633\u062A\u0646\u062F\u0627\u062A" ;;
        mp3|wav|m4a|ogg) echo "\u0635\u0648\u062A" ;;
        zip|rar|7z|tar|gz) echo "\u0623\u0631\u0634\u064A\u0641" ;;
        exe|msi|dmg|apk) echo "\u0628\u0631\u0627\u0645\u062C" ;;
        *) echo "\u062A\u0627\u0646\u064A" ;;
    esac
}

shopt -s nullglob
for path in "$folder"/*; do
    [[ -f "$path" ]] || continue
    name="$(basename "$path")"
    [[ "$name" == .* ]] && continue

    ext="\${name##*.}"
    category="$(category_for "$ext")"
    target_dir="$folder/$category"
    target="$target_dir/$name"

    if [[ -e "$target" ]]; then
        echo "\u0627\u062A\u062E\u0637\u0649 (\u0645\u0648\u062C\u0648\u062F): $name"
        continue
    fi

    if [[ "$dry_run" == "--dry-run" ]]; then
        echo "\u0647\u064A\u0646\u0642\u0644 $name \u2192 $category/"
    else
        mkdir -p "$target_dir"
        mv "$path" "$target"
        echo "\u0628\u064A\u0646\u0642\u0644 $name \u2192 $category/"
    fi
    counts["$category"]=$(( \${counts["$category"]:-0} + 1 ))
done

echo
total=0
for key in "\${!counts[@]}"; do
    total=$(( total + counts["$key"] ))
done
echo "\u0627\u0644\u0645\u0644\u0641\u0627\u062A: $total"
for key in "\${!counts[@]}"; do
    echo "- $key: \${counts[$key]}"
done
[[ "$dry_run" == "--dry-run" ]] && echo "(\u062F\u064A \u062A\u062C\u0631\u0628\u0629\u060C \u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629 \u0627\u062A\u0646\u0642\u0644\u062A)"
`}]}function q(e){let t=e.fields.map(n=>`    { key: '${n.key}', label: '${n.ar}', type: '${n.type}'${n.options?`, options: ${JSON.stringify(n.options)}`:""} }`).join(`,
`),r=e.fields.some(n=>n.type==="bool");return[{name:"App.jsx",code:`import { useEffect, useMemo, useState } from 'react';
import './app.css';

// \u0643\u0644 ${e.entityAr} \u0644\u064A\u0647\u0627 \u0627\u0644\u062D\u0642\u0648\u0644 \u062F\u064A \u2014 \u0632\u0648\u0651\u062F \u0623\u0648 \u063A\u064A\u0651\u0631 \u0628\u0631\u0627\u062D\u062A\u0643.
const FIELDS = [
${t}
];

const STORAGE_KEY = 'studio-${e.id}-v1';

function emptyDraft() {
    const draft = {};
    FIELDS.forEach((field) => {
        draft[field.key] = field.type === 'bool' ? false : '';
    });
    return draft;
}

export default function App() {
    const [items, setItems] = useState([]);
    const [draft, setDraft] = useState(emptyDraft);
    const [query, setQuery] = useState('');

    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) setItems(JSON.parse(saved));
        } catch (error) {
            console.warn('\u0645\u0642\u062F\u0631\u0646\u0627\u0634 \u0646\u0642\u0631\u0623 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629', error);
        }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch (error) {
            console.warn('\u0645\u0642\u062F\u0631\u0646\u0627\u0634 \u0646\u062D\u0641\u0638', error);
        }
    }, [items]);

    const visible = useMemo(() => {
        const text = query.trim();
        if (!text) return items;
        return items.filter((item) =>
            Object.values(item).some((value) => String(value).includes(text))
        );
    }, [items, query]);

    function addItem(event) {
        event.preventDefault();
        const titleField = FIELDS[0].key;
        if (!String(draft[titleField]).trim()) return;
        setItems((current) => [{ id: String(Date.now()), ...draft }, ...current]);
        setDraft(emptyDraft());
    }

    function toggle(id) {
        setItems((current) => current.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
    }

    function remove(id) {
        setItems((current) => current.filter((item) => item.id !== id));
    }

    return (
        <div className="wrap">
            <header className="top">
                <h1>${e.ar}</h1>
                <p className="sub">{items.length} ${e.entityAr}</p>
            </header>

            <form className="card" onSubmit={addItem}>
                <div className="grid">
                    {FIELDS.filter((field) => field.type !== 'bool').map((field) => (
                        <label className="field" key={field.key}>
                            <span>{field.label}</span>
                            {field.type === 'select' ? (
                                <select
                                    value={draft[field.key]}
                                    onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })}
                                >
                                    {(field.options || []).map((option) => (
                                        <option key={option} value={option}>{option}</option>
                                    ))}
                                </select>
                            ) : (
                                <input
                                    type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
                                    value={draft[field.key]}
                                    onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })}
                                />
                            )}
                        </label>
                    ))}
                </div>
                <button className="btn primary" type="submit" style={{ marginTop: 14 }}>\u0625\u0636\u0627\u0641\u0629</button>
            </form>

            <div className="toolbar">
                <input
                    type="text"
                    placeholder="\u0627\u0628\u062D\u062B..."
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                />
            </div>

            <ul className="list">
                {visible.map((item) => (
                    <li className={'item' + (item.done ? ' is-done' : '')} key={item.id}>
                        <div className="item-main">
                            <div className="item-title">{item[FIELDS[0].key] || '(\u0628\u062F\u0648\u0646 \u0627\u0633\u0645)'}</div>
                            <div className="item-meta">
                                {FIELDS.slice(1)
                                    .filter((field) => field.type !== 'bool' && item[field.key])
                                    .map((field) => (
                                        <span className="chip" key={field.key}>{String(item[field.key])}</span>
                                    ))}
                            </div>
                        </div>
${r?`                        <button className="btn icon-btn" type="button" onClick={() => toggle(item.id)}>
                            {item.done ? '\u21A9\uFE0F' : '\u2705'}
                        </button>
`:""}                        <button className="btn icon-btn danger" type="button" onClick={() => remove(item.id)}>\u{1F5D1}\uFE0F</button>
                    </li>
                ))}
                {visible.length === 0 && <li className="empty">\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 ${e.entityAr}.</li>}
            </ul>
        </div>
    );
}
`},{name:"app.css",code:`/* \u0633\u062A\u0627\u064A\u0644 \u0628\u0633\u064A\u0637 \u0644\u0644\u0635\u0641\u062D\u0629 \u2014 \u0627\u0646\u0642\u0644\u0647 \u0644\u0645\u0644\u0641 \u0627\u0644\u0633\u062A\u0627\u064A\u0644 \u0628\u062A\u0627\u0639\u0643 \u0644\u0648 \u0639\u0646\u062F\u0643 \u0648\u0627\u062D\u062F. */
:root {
    --bg: #fbf9f7; --card: #fff; --ink: #241f1d; --muted: #7d7570;
    --line: #ece6e1; --brand: #73a89a; --danger: #cf4a44;
}
@media (prefers-color-scheme: dark) {
    :root { --bg: #151312; --card: #211e1c; --ink: #f2eeea; --muted: #a49d97; --line: #322d2a; --danger: #e57a73; }
}
body { margin: 0; background: var(--bg); color: var(--ink); font-family: system-ui, Tahoma, sans-serif; }
.wrap { max-width: 720px; margin: 0 auto; padding: 24px 16px 56px; }
.top { margin-bottom: 18px; }
h1 { font-size: 26px; margin: 0 0 4px; }
.sub { color: var(--muted); font-size: 14px; margin: 0; }
.card { background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 16px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
@media (max-width: 520px) { .grid { grid-template-columns: 1fr; } }
.field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; }
.field > span { font-weight: 600; }
input, select, button { font: inherit; color: inherit; }
input, select { min-height: 44px; padding: 8px 12px; background: var(--bg); border: 1px solid var(--line); border-radius: 12px; }
.btn { min-height: 44px; padding: 0 16px; border-radius: 12px; border: 1px solid var(--line); background: var(--card); cursor: pointer; }
.btn.primary { background: var(--brand); border-color: var(--brand); color: #10201c; font-weight: 600; }
.btn.icon-btn { width: 40px; min-height: 40px; padding: 0; }
.btn.danger { color: var(--danger); }
.toolbar { margin: 14px 0; }
.toolbar input { width: 100%; }
.list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.item { display: flex; gap: 10px; align-items: flex-start; background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 14px; }
.item.is-done { opacity: .55; }
.item.is-done .item-title { text-decoration: line-through; }
.item-main { flex: 1; min-width: 0; }
.item-title { font-weight: 600; }
.item-meta { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 6px; }
.chip { font-size: 12px; color: var(--muted); background: var(--bg); border: 1px solid var(--line); border-radius: 999px; padding: 2px 10px; }
.empty { color: var(--muted); text-align: center; padding: 24px 0; }
`}]}function z(){return[{name:"App.jsx",code:`import './app.css';

const FEATURES = [
    { icon: '\u26A1', title: '\u0633\u0631\u064A\u0639', text: '\u0628\u062A\u0648\u0635\u0644 \u0644\u0644\u0641\u0643\u0631\u0629 \u0645\u0646 \u063A\u064A\u0631 \u062E\u0637\u0648\u0627\u062A \u0632\u064A\u0627\u062F\u0629.' },
    { icon: '\u{1F3AF}', title: '\u0645\u0631\u0643\u0651\u0632', text: '\u0643\u0644 \u0642\u0633\u0645 \u0628\u064A\u0642\u0648\u0644 \u062D\u0627\u062C\u0629 \u0648\u0627\u062D\u062F\u0629 \u0648\u0627\u0636\u062D\u0629.' },
    { icon: '\u{1F4F1}', title: '\u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644', text: '\u0628\u064A\u0634\u062A\u063A\u0644 \u062D\u0644\u0648 \u0639\u0644\u0649 \u0623\u064A \u0634\u0627\u0634\u0629.' },
    { icon: '\u{1F512}', title: '\u0628\u0633\u064A\u0637', text: '\u0645\u0646 \u063A\u064A\u0631 \u062A\u0639\u0642\u064A\u062F \u0648\u0644\u0627 \u0645\u0643\u062A\u0628\u0627\u062A \u0632\u064A\u0627\u062F\u0629.' },
];

export default function App() {
    return (
        <div className="page">
            <header className="nav">
                <strong>\u0627\u0633\u0645 \u0627\u0644\u0645\u0634\u0631\u0648\u0639</strong>
                <a className="btn" href="#contact">\u062A\u0648\u0627\u0635\u0644</a>
            </header>

            <section className="hero">
                <p className="eyebrow">\u062D\u0644 \u0628\u0633\u064A\u0637 \u0644\u0645\u0634\u0643\u0644\u0629 \u062D\u0642\u064A\u0642\u064A\u0629</p>
                <h1>\u0627\u0628\u0646\u0650 \u062D\u0627\u062C\u0629 \u0627\u0644\u0646\u0627\u0633 \u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627</h1>
                <p className="lead">
                    \u0635\u0641\u062D\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629 \u0628\u062A\u0634\u0631\u062D \u0641\u0643\u0631\u062A\u0643 \u0641\u064A \u0646\u0635 \u062F\u0642\u064A\u0642\u0629: \u0625\u064A\u0647 \u0627\u0644\u0645\u0634\u0643\u0644\u0629\u060C \u0625\u064A\u0647 \u0627\u0644\u062D\u0644\u060C \u0648\u0625\u0632\u0627\u064A \u0627\u0644\u0646\u0627\u0633 \u062A\u0648\u0635\u0644\u0643.
                </p>
                <div className="actions">
                    <a className="btn primary" href="#contact">\u0627\u0628\u062F\u0623 \u062F\u0644\u0648\u0642\u062A\u064A</a>
                    <a className="btn" href="#features">\u0627\u0639\u0631\u0641 \u0623\u0643\u062A\u0631</a>
                </div>
            </section>

            <section className="card" id="features">
                <h2>\u0644\u064A\u0647 \u062F\u0647 \u0645\u0641\u064A\u062F\u061F</h2>
                <div className="grid">
                    {FEATURES.map((feature) => (
                        <div key={feature.title}>
                            <div className="icon">{feature.icon}</div>
                            <strong>{feature.title}</strong>
                            <p className="sub">{feature.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="card stats">
                <div><strong>\u0663</strong><span className="sub">\u062F\u0642\u0627\u064A\u0642 \u062A\u0628\u062F\u0623</span></div>
                <div><strong>\u0661\u0660\u0660\u066A</strong><span className="sub">\u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644</span></div>
                <div><strong>\u0660</strong><span className="sub">\u0645\u0643\u062A\u0628\u0627\u062A \u062E\u0627\u0631\u062C\u064A\u0629</span></div>
            </section>

            <section className="card" id="contact">
                <h2>\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0627\u064A\u0627</h2>
                <p className="sub">\u0627\u0628\u0639\u062A \u0631\u0633\u0627\u0644\u0629 \u0648\u0623\u0646\u0627 \u0628\u0631\u062F \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u064A\u0648\u0645.</p>
                <div className="actions">
                    <a className="btn primary" href="mailto:you@example.com">\u0625\u064A\u0645\u064A\u0644</a>
                    <a className="btn" href="https://wa.me/201000000000">\u0648\u0627\u062A\u0633\u0627\u0628</a>
                </div>
            </section>

            <footer className="sub">\xA9 {new Date().getFullYear()} \u0627\u0633\u0645 \u0627\u0644\u0645\u0634\u0631\u0648\u0639</footer>
        </div>
    );
}
`},{name:"app.css",code:`:root { --bg: #fbf9f7; --card: #fff; --ink: #241f1d; --muted: #7d7570; --line: #ece6e1; --brand: #73a89a; }
@media (prefers-color-scheme: dark) {
    :root { --bg: #151312; --card: #211e1c; --ink: #f2eeea; --muted: #a49d97; --line: #322d2a; }
}
body { margin: 0; background: var(--bg); color: var(--ink); font-family: system-ui, Tahoma, sans-serif; line-height: 1.65; }
.page { max-width: 760px; margin: 0 auto; padding: 20px 16px 48px; }
.nav { display: flex; align-items: center; justify-content: space-between; }
.hero { padding: 40px 0 28px; }
.eyebrow { color: var(--muted); margin: 0 0 10px; }
h1 { font-size: 36px; line-height: 1.2; margin: 0 0 14px; letter-spacing: -.02em; }
h2 { font-size: 20px; margin: 0 0 12px; }
.lead { color: var(--muted); font-size: 17px; margin: 0 0 22px; max-width: 38ch; }
.actions { display: flex; gap: 10px; flex-wrap: wrap; }
.btn { min-height: 44px; padding: 0 18px; display: inline-grid; place-items: center; border-radius: 12px; border: 1px solid var(--line); background: var(--card); color: inherit; text-decoration: none; }
.btn.primary { background: var(--brand); border-color: var(--brand); color: #10201c; font-weight: 600; }
.card { background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 18px; margin-bottom: 16px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
@media (max-width: 520px) { .grid { grid-template-columns: 1fr; } }
.icon { font-size: 22px; }
.sub { color: var(--muted); font-size: 14px; margin: 4px 0 0; }
.stats { display: flex; justify-content: space-between; text-align: center; gap: 10px; }
.stats > div { flex: 1; display: flex; flex-direction: column; }
.stats strong { font-size: 24px; }
`}]}var R={html:["\u0627\u0646\u0633\u062E \u0627\u0644\u0643\u0648\u062F \u0641\u064A \u0645\u0644\u0641 \u0627\u0633\u0645\u0647 index.html","\u0627\u0641\u062A\u062D \u0627\u0644\u0645\u0644\u0641 \u0628\u062F\u0628\u0644 \u0643\u0644\u064A\u0643 \u0641\u064A \u0623\u064A \u0645\u062A\u0635\u0641\u062D","\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0628\u062A\u062A\u062D\u0641\u0638 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643"],react:["\u0627\u0646\u0633\u062E \u0627\u0644\u0645\u0644\u0641\u064A\u0646 \u0641\u064A \u0645\u0634\u0631\u0648\u0639 React (Vite \u0623\u0648 Next.js)",'import App from "./App.jsx" \u0648\u062D\u0637\u0647 \u0641\u064A \u0635\u0641\u062D\u062A\u0643',"\u0634\u063A\u0651\u0644 \u0627\u0644\u0645\u0634\u0631\u0648\u0639: npm run dev"],"python-data":["pip install flask","python app.py","\u0627\u0641\u062A\u062D http://127.0.0.1:5000"],"python-api":["pip install flask","python app.py","\u062C\u0631\u0651\u0628: curl http://127.0.0.1:5000/items"],"python-bot":["\u0627\u0639\u0645\u0644 \u0628\u0648\u062A \u0645\u0646 @BotFather \u0648\u062E\u062F \u0627\u0644\u062A\u0648\u0643\u0646","pip install requests","BOT_TOKEN=\u0627\u0644\u062A\u0648\u0643\u0646 python bot.py"],"python-script":["python organize.py ~/Downloads --dry-run","\u0644\u0648 \u0627\u0644\u062A\u0642\u0631\u064A\u0631 \u0639\u062C\u0628\u0643: python organize.py ~/Downloads"],"node-api":["npm init -y && npm install express","node server.js","\u062C\u0631\u0651\u0628: curl http://localhost:3000/items"],"node-bot":["BOT_TOKEN=\u0627\u0644\u062A\u0648\u0643\u0646 node bot.js","\u0627\u0628\u0639\u062A /start \u0644\u0644\u0628\u0648\u062A \u0641\u064A \u062A\u0644\u064A\u062C\u0631\u0627\u0645"],"node-script":["node organize.js ~/Downloads --dry-run","\u0644\u0648 \u0627\u0644\u062A\u0642\u0631\u064A\u0631 \u0639\u062C\u0628\u0643: node organize.js ~/Downloads"],"go-api":["go run main.go","\u062C\u0631\u0651\u0628: curl http://localhost:8080/items"],"bash-script":["chmod +x organize.sh","./organize.sh ~/Downloads --dry-run","\u0644\u0648 \u0639\u062C\u0628\u0643: ./organize.sh ~/Downloads"]};function ne(e,t){return e==="html"||e==="react"?e:e+"-"+t}function M(e,t){let r=R[ne(t,e.kind)]||R[t]||[],n=o=>({files:o,run:r,headline:e.ar+" \xB7 "+t});return t==="html"?e.kind==="data"?n([{name:"index.html",code:E(e)}]):e.kind==="calc"?n([{name:"index.html",code:I()}]):e.kind==="converter"?n([{name:"index.html",code:S()}]):e.kind==="timer"?n([{name:"index.html",code:_()}]):e.kind==="quiz"?n([{name:"index.html",code:N()}]):e.kind==="game"?n([{name:"index.html",code:$()}]):n([{name:"index.html",code:T()}]):t==="react"?e.kind==="data"?n(q(e)):n(z()):t==="python"?e.kind==="data"?n(A(e)):e.kind==="api"?n(C(e)):e.kind==="bot"?n(j()):n(B()):t==="node"?e.kind==="api"?n(D(e)):e.kind==="bot"?n(O()):n(L()):n(t==="go"?P(e):F())}window.Engine={BLUEPRINTS:u,LANGS:v,SUPPORT:y,parseIdea:b,bpById:w,langsFor:k,generate:M};})();
