/**
 * Links for source tags. These point at the best public page for each source.
 * The medical advisor must confirm or replace each with the exact page for each
 * fact before launch ("Facts to check before launch" in content/full_scripts.md).
 * A tag without a link here shows as a plain "Source: ..." label.
 */
export const SOURCE_URLS: Record<string, string> = {
  NHS: 'https://www.nhs.uk/live-well/quit-smoking/',
  CDC: 'https://www.cdc.gov/tobacco/about/benefits-of-quitting.html',
  WHO: 'https://www.who.int/news-room/fact-sheets/detail/tobacco',
  'WHO 2023': 'https://www.who.int/news-room/fact-sheets/detail/tobacco',
  'WHO 2026': 'https://www.who.int/news-room/fact-sheets/detail/tobacco',
  NIDA: 'https://nida.nih.gov/research-topics/tobacco-nicotine-e-cigarettes',
  'Cochrane 2023': 'https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD015226.pub2/full',
  'Cochrane 2021': 'https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD013522.pub2/full',
  'Cochrane 2019': 'https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD013308/full',
  'US Surgeon General 1990': 'https://www.ncbi.nlm.nih.gov/books/NBK236254/',
  'US Surgeon General 2014': 'https://www.ncbi.nlm.nih.gov/books/NBK179276/',
  'NICE NG209': 'https://www.nice.org.uk/guidance/ng209',
  'Heatherton 1989': 'https://pubmed.ncbi.nlm.nih.gov/2790386/',
  'Kroenke 2003': 'https://pubmed.ncbi.nlm.nih.gov/14583691/',
  'Hackshaw 2018': 'https://www.bmj.com/content/360/bmj.j5855',
  'Taylor et al. 2014 BMJ': 'https://www.bmj.com/content/348/bmj.g1151',
  'AASM 2017': 'https://jcsm.aasm.org/doi/10.5664/jcsm.6470',
  'Kenford et al. 1994': 'https://pubmed.ncbi.nlm.nih.gov/8301790/',
};

export const sourceLabel = (tag: string) => tag.replace(/ \d{4}$/, '');
