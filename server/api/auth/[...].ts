import GithubProvider from 'next-auth/providers/github'
import { NuxtAuthHandler } from '#auth'
import  CredentialsProvider  from 'next-auth/providers/credentials'

export default NuxtAuthHandler({
  // A secret string you define, to ensure correct encryption
  secret: process.env.NUXT_AUTH_SECRET!,
  pages: {
   signIn: '/login'
  },
  providers: [
    // @ts-expect-error Use .default here for it to work during SSR.
    GithubProvider.default({
      clientId:process.env.GITHUB_CLIENT_ID!,
      clientSecret:process.env.GITHUB_CLIENT_SECRET!
    }),
     // @ts-expect-error Use
     CredentialsProvider.default({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials:any){
        
      const user = {
             id:"1",
             email:'test@example.com',
             password:'password'
      }
      if(credentials?.email === user.email && credentials?.password === user.password){
        return user
      }
    },
     })
  ],
})
