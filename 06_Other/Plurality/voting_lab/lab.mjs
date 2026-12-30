import {lessons} from './scenarios.mjs?v=2';
import {count, rate, transcript} from './count.mjs?v=2';
import {startMarks} from '../../../voting_lab/marks.mjs?v=9';

startMarks('plurality', lessons, {count, rate, transcript});
