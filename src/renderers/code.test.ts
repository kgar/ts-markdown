import { tsMarkdown } from '../rendering';
import { CodeEntry } from './code';

describe('given a code entry', () => {
  describe('with a string value', () => {
    const codeEntry: CodeEntry = {
      code: 'Hello, world!',
    };

    test('renders a code line with the specified string as text', () => {
      expect(tsMarkdown([codeEntry])).toBe(`\`${codeEntry.code}\``);
    });
  });

  describe('with string beginning and ending with backticks', () => {
    const codeEntry: CodeEntry = {
      code: '`${example}`',
    };

    test('renders code segment with 1 extra space between text and wrapping backticks', () => {
      expect(tsMarkdown([codeEntry])).toBe('`` `${example}` ``');
    });
  });

  describe('with backtick on one boundary only', () => {
    test.each([
      ['sql`SELECT 1`', '`` sql`SELECT 1` ``'],
      ['`foo', '`` `foo ``'],
      [' `', '``  ` ``'],
      ['` ', '`` `  ``'],
      ['`', '`` ` ``'],
      ['``foo', '``` ``foo ```'],
      ['foo``', '``` foo`` ```'],
    ])('pads both sides symmetrically for %j', (input, expected) => {
      expect(tsMarkdown([{ code: input }])).toBe(expected);
    });
  });

  describe('without boundary backticks', () => {
    test.each([
      [' ', '` `'],
      ['a`b', '``a`b``'],
    ])('does not add extra padding for %j', (input, expected) => {
      expect(tsMarkdown([{ code: input }])).toBe(expected);
    });
  });

  describe('with looping', () => {
    for (let i = 0; i < 10; i++) {
      describe(`with ${
        i + 1
      } consecutive backtick within the code text`, () => {
        const codeEntry: CodeEntry = {
          code: ' ' + ''.padEnd(i + 1, '`') + ' ',
        };

        test('renders code segment with 2 surrounding backticks', () => {
          const codeIndicator = ''.padEnd(i + 2, '``');
          expect(tsMarkdown([codeEntry])).toBe(
            codeIndicator + codeEntry.code + codeIndicator
          );
        });
      });
    }
  });
});
