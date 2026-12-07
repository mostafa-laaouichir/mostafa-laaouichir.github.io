window.PORTFOLIO_PROJECTS = [
  {
    slug:'velacare', name:'VelaCare', category:'finance', domain:'Healthcare · Operational finance', color:'#8fa8ff',
    question:'Which facilities need attention when the network looks on target?',
    description:'A connected view of submissions, collections, targets and aged receivables across a healthcare network.',
    metric:'44 facilities', metricLabel:'One connected performance review',
    cover:'overview', period:'Reporting snapshot · 24 September 2025',
    tools:['SQL Server','Power BI','DAX','DirectQuery'], pdf:'VelaCare-Dashboard.pdf',
    problem:'Network attainment can conceal individual facilities below target. Monthly activity also needs to be distinguished from accumulated receivables.',
    approach:'Consolidate extracts in SQL, define reporting-day prorata and flow-versus-stock measures, then connect network reporting to facility priorities and aging worklists.',
    decision:'Start joint submissions and collections follow-up with the seven facilities below both targets. Review aged submission and patient-balance queues separately.',
    findings:[['111.6%','Submissions reach 111.6% of target to date, while collections reach 101.0%.'],['7 facilities','Seven of 44 facilities are below both targets despite overall network attainment.'],['32.8%','Unsubmitted claims over 60 days represent MAD 104.13M, or 32.8% of unsubmitted stock.']],
    method:'BULK INSERT loading and consolidated SQL views supported the original DirectQuery reporting. DAX handles reporting-day targets, gaps and aging. Arithmetic and native Power BI checks support validation.',
    gallery:[['landing','Welcome'],['overview','Overview'],['variances','Variance analysis'],['priorities','Facility priorities'],['receivables','Receivables']]
  },
  {
    slug:'foliopulse', name:'FolioPulse', category:'commercial', domain:'Book distribution · Sales & fulfilment', color:'#67c6c2',
    question:'Where is the budget gap—and can stock cover open demand?',
    description:'Sales, budget, inventory and open orders brought together for a more useful commercial review.',
    metric:'83.0% of budget',metricLabel:'Interpret the gap in its reporting context',cover:'overview',period:'Sales through 6 October 2026 · Inventory at 7 October',
    tools:['SQL Server','Power BI','DAX','Import'],pdf:'FolioPulse-Dashboard.pdf',
    problem:'Separate sales, stock and order extracts make it difficult to connect a headline budget gap to a product-level fulfilment action.',
    approach:'Automate loading of Sales_2026, Inventory and OpenOrders with BULK INSERT, consolidate SQL views, and connect the three facts through shared product keys in Power BI.',
    decision:'Review the remaining-month forecast before judging October, plan availability around the seasonal peak, and investigate the three products with uncovered open demand.',
    findings:[['MAD 54.56M','Revenue reaches 83.0% of the MAD 65.75M budget through October. October includes only six sales days against a full-month budget.'],['67.7%','July–September accounts for 67.7% of revenue, highlighting the seasonal availability window.'],['3 products','Three products have open demand and no available stock, worth MAD 60,206 at selling value.']],
    method:'Manual ERP extracts feed SQL Server loading, cleaning, joins and consolidated views. A Power BI Import model connects sales, stock and open orders. Independent CSV totals are used to reconcile the model.',
    gallery:[['landing','Welcome'],['overview','Overview'],['school-supplies','School supplies'],['sales-team','Sales team']]
  },
  {
    slug:'circulens',name:'CircuLens',category:'commercial',domain:'Press distribution · Circulation',color:'#eab4bf',
    question:'Is revenue growth translating into efficient circulation?',
    description:'Revenue, supplied copies, unsold returns and channel performance viewed in the same analytical frame.',
    metric:'+6.2% revenue',metricLabel:'Growth and allocation efficiency, assessed together',cover:'overview',period:'Year to date · 3 October 2026',
    tools:['SQL Server','Power BI','DAX','Import'],pdf:'CircuLens-Dashboard.pdf',
    problem:'An improving revenue total can obscure unsold stock and allocation inefficiency. Partial-month budgets also need careful interpretation.',
    approach:'Consolidate and clean two-year extracts in SQL, define comparable-period measures, then connect publication, customer, agency and retail-chain reporting.',
    decision:'Investigate publication and agency combinations with high unsold rates and meaningful supply volumes. Test allocations while monitoring service levels.',
    findings:[['MAD 10.04M','Revenue through 3 October is 6.2% above the same cutoff in 2025, adding MAD 588.1k.'],['32.9% unsold','424,612 of 1,289,351 supplied copies remain unsold. Revenue growth and allocation efficiency need separate review.'],['3 October days','Three recorded sales days are compared with a full-month budget. The apparent monthly gap is not a completed-month result.']],
    method:'The original SQL preparation consolidated up to 8 million source rows across 2025–2026. SQL views, an Import model and DAX support comparable-period and circulation analysis. Six native Power BI control totals were reconciled independently.',
    gallery:[['landing','Welcome'],['overview','Overview'],['customers','Customer comparison'],['agencies','Agency performance']]
  },
  {
    slug:'capital-atlas',name:'Capital Atlas',category:'economics',domain:'Agriculture · Economic analysis',color:'#a8c67d',
    question:'How much investment remains after depreciation?',
    description:'An economic perspective on investment, asset consumption, capital stock and agricultural contribution.',
    metric:'853,576 observations',metricLabel:'A shared view of capital and macro indicators',cover:'overview',period:'FAOSTAT · 1995–2023 · Constant 2015 USD',
    tools:['Power Query','Power BI','DAX','FAOSTAT'],pdf:null,
    problem:'Gross investment alone overstates the addition after asset consumption. Economic contribution and investment growth are different measures that need a consistent comparison basis.',
    approach:'Prepare FAOSTAT capital-stock and macro-indicator data in Power Query, model separate facts with shared geography and calendar dimensions, and define comparable real-price and complete-window measures.',
    decision:'Assess investment alongside depreciation and net capital stock. Use like-for-like years, geographies and price bases before drawing economic conclusions.',
    findings:[['+50.5%','Morocco’s average annual investment rises from $1.77B in 2004–2013 to $2.66B in 2014–2023.'],['$631.8M net','Morocco’s 2023 investment of $2.62B is offset by $1.98B of depreciation.'],['+0.64 pp','Africa’s sector GDP share rises from 14.82% to 15.46% in 2014–2023. This is context, not a causal productivity estimate.']],
    method:'Public FAOSTAT CSVs are prepared in Power Query with explicit types, locale-aware numeric conversion and text geography identifiers. Shared dimensions connect capital and macro facts. Source counts and known snapshot values provide model checks.',
    gallery:[['overview','Overview'],['investment-and-capital','Investment & capital'],['economic-contribution','Economic contribution'],['country-benchmarking','Country benchmarking']]
  }
];
