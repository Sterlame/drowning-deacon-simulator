// Things people say in the middle of somebody else's telling of it: the films, and the bits he remembers. The start of the line, and whose voice it is.
// Only what's between the quotation marks is heard. What he thinks to himself never is
const SAID = [
  ['“Some people died, sir,”', 'pc2'], ['“I’m going to put that I never', 'pc2'], ['“Aren’t you coming?”', 'duffel'], ['I could hear her on the landing.', 'joan'],
  ['“Hello. Sorry. The man who reads', 'voice'], ['“This isn’t the news.', 'voice'], ['“Danny? It’s me.', 'voiced'], ['“I don’t care that you took', 'voiced'], ['“It’s getting really frightening', 'voiced'],
  ['“I said I’d go last,”', 'simon'], ['“Happy birthday, love,”', 'matt'], ['“I do love her, you know,”', 'matt'], ['“It was a Tuesday,”', 'matt'], ['“I know what you’re thinking,”', 'matt'], ['“I was forty-four,”', 'matt'], ['“I never went back for that', 'matt'], ['“I’d still got her list,”', 'matt'], ['“The front doors were still', 'matt'],
  ['“My mother had died that spring,”', 'john'], ['“I came round that bend', 'john'], ['“I climbed out without', 'john'], ['“I’d never prayed before', 'john'], ['“And he opened his eyes.”', 'john'], ['“Then there was a light on the road', 'john'], ['“That man lived,”', 'john'],
  ['“You knew about the beds!', 'terry'], ['“Get him out! Put him out', 'protester'], ['It went round the whole of the room.', 'crowd7'],
];
export const whose = t => { t = t.replaceAll('**', ''); return SAID.find(([a]) => t.startsWith(a))?.[1] || ''; };
