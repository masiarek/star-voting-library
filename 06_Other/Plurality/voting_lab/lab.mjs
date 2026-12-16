import {lessons} from './scenarios.mjs?v=1';
import {count, rate, transcript} from './count.mjs?v=1';
import {startMarks} from '../../../voting_lab/marks.mjs?v=1';

startMarks('plurality', lessons, {count, rate, transcript});
