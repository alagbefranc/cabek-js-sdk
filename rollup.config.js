import typescript from 'rollup-plugin-typescript2';

export default {
  input: 'src/cabek-sdk.ts',
  output: [
    {
      file: 'dist/cabek-sdk.js',
      format: 'cjs',
      sourcemap: true
    },
    {
      file: 'dist/cabek-sdk.esm.js',
      format: 'es',
      sourcemap: true
    }
  ],
  external: ['axios', 'ws', 'events'],
  plugins: [
    typescript({
      tsconfig: './tsconfig.json',
      clean: true
    })
  ]
};
