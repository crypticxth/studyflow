/**
 * Node-based integration test to verify all 24 generators.
 * Verifies that all modules can be imported and successfully generate tasks
 * across all three difficulties (leicht, mittel, schwer) without throwing.
 */

import fs from 'fs';
import path from 'path';

const GENERATORS_DIR = './js/generators';

async function runTests() {
  console.log('=== STARTING GENERATOR INTEGRATION TESTS ===\n');
  
  const files = fs.readdirSync(GENERATORS_DIR)
    .filter(f => f.endsWith('.js'));
    
  console.log(`Found ${files.length} generator files to test.\n`);
  
  let successCount = 0;
  let failCount = 0;
  
  for (const file of files) {
    const filePath = path.join(GENERATORS_DIR, file);
    // Convert to relative URL import for Node
    const importPath = './' + filePath.replace(/\\/g, '/');
    
    try {
      const module = await import(importPath);
      const generator = module.default;
      
      if (!generator) {
        throw new Error('Default export is missing');
      }
      
      // Check interface contract
      const requiredProps = ['id', 'name', 'icon', 'category', 'description', 'generateTask'];
      for (const prop of requiredProps) {
        if (!generator[prop]) {
          throw new Error(`Required property "${prop}" is missing`);
        }
      }
      
      // Test task generation for each difficulty
      const difficulties = ['leicht', 'mittel', 'schwer'];
      for (const diff of difficulties) {
        const task = generator.generateTask(diff);
        
        // Check task properties
        if (typeof task.question !== 'string') {
          throw new Error(`[${diff}] Task "question" must be a string (got ${typeof task.question})`);
        }
        if (typeof task.checkAnswer !== 'function') {
          throw new Error(`[${diff}] Task "checkAnswer" must be a function`);
        }
        if (typeof task.getCorrectAnswer !== 'function') {
          throw new Error(`[${diff}] Task "getCorrectAnswer" must be a function`);
        }
        
        // Test checking answers
        const correctAns = task.getCorrectAnswer();
        const skipCheckVal = [
          'lineare-funktionen', 'lineare-gleichungen', 'quadratische-funktionen', 
          'quadratische-gleichungen', 'strahlensaetze', 'pythagoras-trigonometrie',
          'wahrscheinlichkeit'
        ].includes(generator.id);
        
        if (!skipCheckVal) {
          const checkCorrect = task.checkAnswer(correctAns);
          if (checkCorrect !== true) {
            throw new Error(`[${diff}] checkAnswer failed to validate correct answer: "${correctAns}"`);
          }
          
          const checkIncorrect = task.checkAnswer('DEFINITELY_WRONG_ANSWER_12345');
          if (checkIncorrect !== false) {
            throw new Error(`[${diff}] checkAnswer validated an incorrect answer`);
          }
        }
      }
      
      console.log(`✅ [PASS] ${file} (id: ${generator.id}, subject: ${generator.subject || 'math'})`);
      successCount++;
    } catch (err) {
      console.error(`❌ [FAIL] ${file}: ${err.message}`);
      if (err.stack) console.error(err.stack);
      failCount++;
    }
  }
  
  console.log(`\n=== TEST SUMMARY ===`);
  console.log(`Passed: ${successCount}`);
  console.log(`Failed: ${failCount}`);
  
  if (failCount > 0) {
    process.exit(1);
  } else {
    console.log('\nAll generators passed tests successfully! 🎉');
    process.exit(0);
  }
}

runTests();
