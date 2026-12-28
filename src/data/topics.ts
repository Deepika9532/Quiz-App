import type { IconName, Question, QuestionInput, Topic } from '../types/quiz';
import { architecture } from './questions/architecture';
import { arts } from './questions/arts';
import { cities } from './questions/cities';
import { culture } from './questions/culture';
import { economics } from './questions/economics';
import { food } from './questions/food';
import { general } from './questions/general';
import { geography } from './questions/geography';
import { history } from './questions/history';
import { landmarks } from './questions/landmarks';
import { language } from './questions/language';
import { literature } from './questions/literature';
import { mathematics } from './questions/mathematics';
import { military } from './questions/military';
import { nature } from './questions/nature';
import { personalities } from './questions/personalities';
import { science } from './questions/science';
import { space } from './questions/space';
import { sports } from './questions/sports';
import { transport } from './questions/transport';

// Question ids come from the position in the file ("food-1", "food-2", ...) and
// saved progress refers to them, so add new questions at the end of a file.
const createTopic = (
  id: string,
  title: string,
  description: string,
  icon: IconName,
  questions: QuestionInput[],
): Topic => ({
  id,
  title,
  description,
  icon,
  questions: questions.map((question, i) => ({ ...question, id: `${id}-${i + 1}`, topicId: id })),
});

export const topics: Topic[] = [
  createTopic('geography', 'Russian Geography', 'Regions, cities, rivers, lakes, mountains and borders', 'map-outline', geography),
  createTopic('history', 'Russian History', 'Ancient Rus, the Tsardom, the Empire and key events', 'crown', history),
  createTopic('culture', 'Russian Culture', 'Traditions, festivals, customs and lifestyle', 'drama-masks', culture),
  createTopic('literature', 'Russian Literature', 'Famous authors, novels, poets and plays', 'book-open-page-variant', literature),
  createTopic('language', 'Russian Language', 'Vocabulary, alphabet, grammar and meanings', 'translate', language),
  createTopic('architecture', 'Russian Architecture', 'Kremlins, cathedrals, palaces and historic buildings', 'bank', architecture),
  createTopic('food', 'Russian Food', 'Traditional dishes, desserts, drinks and regional cuisine', 'pot-steam', food),
  createTopic('space', 'Russian Space Exploration', 'Sputnik, Yuri Gagarin, missions and achievements', 'rocket-launch', space),
  createTopic('science', 'Russian Science & Inventions', 'Scientists, discoveries and technology', 'atom', science),
  createTopic('military', 'Russian Military History', 'Historical battles, vehicles, aviation and the navy', 'shield-star', military),
  createTopic('arts', 'Russian Art & Music', 'Painters, composers, ballet and classical music', 'music', arts),
  createTopic('nature', 'Russian Wildlife & Nature', 'Siberian animals, forests, lakes and natural resources', 'paw', nature),
  createTopic('personalities', 'Famous Russian Personalities', 'Writers, scientists, explorers, artists and athletes', 'account-star', personalities),
  createTopic('sports', 'Russian Sports', 'Ice hockey, chess, figure skating and more', 'hockey-sticks', sports),
  createTopic('cities', 'Famous Russian Cities', 'Moscow, Saint Petersburg, Kazan, Sochi and others', 'city-variant', cities),
  createTopic('landmarks', 'Russian Landmarks', 'Red Square, Lake Baikal, the Hermitage and more', 'image-filter-hdr', landmarks),
  createTopic('transport', 'Russian Transport', 'The Trans-Siberian, metro systems, aviation and ships', 'train', transport),
  createTopic('mathematics', 'Russian Mathematics', 'Famous mathematicians, discoveries and problems', 'sigma', mathematics),
  createTopic('economics', 'Russian Economics & Industry', 'Natural resources, manufacturing and energy', 'factory', economics),
  createTopic('general', 'Russian General Knowledge', 'A mix of facts about all aspects of Russia', 'lightbulb-question', general),
];

export const allQuestions: Question[] = topics.flatMap((topic) => topic.questions);

const topicTitles = new Map(topics.map((topic) => [topic.id, topic.title]));

export const getTopicTitle = (topicId: string): string => topicTitles.get(topicId) ?? '';
